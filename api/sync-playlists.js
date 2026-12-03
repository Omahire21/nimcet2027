import {
  fetchPlaylistsBatch,
  fetchChannelPlaylists,
  resolvePlaylistId,
  isRealYouTubePlaylistId,
} from "./_youtube.js";

// In-memory cache per serverless instance (60s TTL)
const CACHE_TTL_MS = 60 * 1000;
const cache = new Map();
const channelCache = new Map();

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve({});
      }
    });
    req.on("error", () => resolve({}));
  });
}

function sendJson(res, status, payload, cacheSeconds = 0) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (cacheSeconds > 0) {
    res.setHeader("Cache-Control", `public, s-maxage=${cacheSeconds}, stale-while-revalidate=${cacheSeconds * 2}`);
  } else {
    res.setHeader("Cache-Control", "no-store");
  }
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  try {
    let requestedIds = [];
    let requestedHandles = [];
    let forceRefresh = false;

    if (req.method === "GET") {
      const url = new URL(req.url || "/", "http://localhost");
      const idsParam = url.searchParams.get("ids") || "";
      forceRefresh = url.searchParams.get("refresh") === "1";
      requestedIds = idsParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    } else if (req.method === "POST") {
      const body = await readJsonBody(req);
      forceRefresh = Boolean(body?.refresh);
      if (Array.isArray(body?.playlistIds)) {
        requestedIds = body.playlistIds.filter((s) => typeof s === "string" && s.trim());
      }
      if (Array.isArray(body?.channelHandles)) {
        requestedHandles = body.channelHandles.filter((s) => typeof s === "string" && s.trim());
      }
    } else {
      return sendJson(res, 405, { error: "Method not allowed" });
    }

    const now = Date.now();
    const channelPlaylists = {};

    for (const handle of requestedHandles) {
      const cachedCh = channelCache.get(handle);
      let discovered = null;
      if (!forceRefresh && cachedCh && now - cachedCh.fetchedAt < CACHE_TTL_MS) {
        discovered = cachedCh.data;
      } else {
        try {
          discovered = await fetchChannelPlaylists(handle);
          if (discovered.length > 0) {
            channelCache.set(handle, { fetchedAt: Date.now(), data: discovered });
          }
        } catch (err) {
          console.error(`Failed to discover playlists for ${handle}:`, err);
          discovered = cachedCh?.data || [];
        }
      }
      channelPlaylists[handle] = discovered || [];
      for (const pl of channelPlaylists[handle]) {
        if (!requestedIds.includes(pl.id)) {
          requestedIds.push(pl.id);
        }
      }
    }

    const playlists = {};
    const staleOrMissing = [];

    for (const rawId of requestedIds) {
      const resolvedId = resolvePlaylistId(rawId);
      if (!isRealYouTubePlaylistId(resolvedId)) continue;

      const cached = cache.get(resolvedId);
      if (!forceRefresh && cached && now - cached.fetchedAt < CACHE_TTL_MS) {
        playlists[rawId] = cached.data;
        if (resolvedId !== rawId) playlists[resolvedId] = cached.data;
      } else {
        staleOrMissing.push({ rawId, resolvedId });
      }
    }

    if (staleOrMissing.length > 0) {
      const freshMap = await fetchPlaylistsBatch(
        staleOrMissing.map((x) => x.resolvedId),
        4
      );

      for (const { rawId, resolvedId } of staleOrMissing) {
        const fresh = freshMap[resolvedId];
        if (fresh) {
          cache.set(resolvedId, { fetchedAt: Date.now(), data: fresh });
          playlists[rawId] = fresh;
          if (resolvedId !== rawId) playlists[resolvedId] = fresh;
        }
      }
    }

    return sendJson(
      res,
      200,
      {
        updatedAt: new Date().toISOString(),
        syncedCount: Object.keys(playlists).length,
        playlists,
        channelPlaylists,
      },
      req.method === "GET" && !forceRefresh ? 60 : 0
    );
  } catch (err) {
    console.error("sync-playlists error:", err);
    return sendJson(res, 500, { error: "Failed to sync YouTube playlists" });
  }
}
