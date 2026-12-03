import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { fetchChannelPlaylists, fetchPlaylistsBatch, resolvePlaylistId } from "../api/_youtube.js";

const dataFilePath = path.resolve("src/data.ts");

function playlistsEqual(a, b) {
  if (a.id !== b.id || a.videoCount !== b.videoCount || a.thumbnail !== b.thumbnail) return false;
  if (a.videos.length !== b.videos.length) return false;
  for (let i = 0; i < a.videos.length; i++) {
    const va = a.videos[i];
    const vb = b.videos[i];
    if (va.id !== vb.id || va.title !== vb.title || va.duration !== vb.duration || va.thumbnail !== vb.thumbnail) {
      return false;
    }
  }
  return true;
}

async function main() {
  const { channelsData } = await import(`${pathToFileURL(dataFilePath).href}?t=${Date.now()}`);

  let changedCount = 0;

  // Discover any new playlists for channels linked to a YouTube channel handle
  const expandedChannels = [];
  for (const ch of channelsData) {
    let nextPlaylists = [...ch.playlists];
    if (ch.youtubeChannelHandle) {
      const discovered = await fetchChannelPlaylists(ch.youtubeChannelHandle);
      const existingIds = new Set(nextPlaylists.map((p) => resolvePlaylistId(p.id)));
      for (const item of discovered) {
        if (!existingIds.has(item.id)) {
          existingIds.add(item.id);
          nextPlaylists.push({
            id: item.id,
            title: item.title,
            thumbnail: "https://i.ytimg.com/vi/default/hqdefault.jpg",
            videoCount: 0,
            videos: [],
          });
          changedCount++;
          console.log(`Discovered new playlist "${item.title}" (${item.id}) for ${ch.name}`);
        }
      }
    }
    expandedChannels.push({ ...ch, playlists: nextPlaylists });
  }

  const allPlaylistIds = [];
  for (const ch of expandedChannels) {
    for (const pl of ch.playlists) {
      allPlaylistIds.push(pl.id);
    }
  }

  console.log(`Checking ${allPlaylistIds.length} playlists against YouTube...`);
  const syncedMap = await fetchPlaylistsBatch(allPlaylistIds, 4);

  const updatedChannels = expandedChannels.map((ch) => ({
    ...ch,
    playlists: ch.playlists.map((pl) => {
      const resolvedId = resolvePlaylistId(pl.id);
      const live = syncedMap[resolvedId];
      if (!live || !live.videos || live.videos.length === 0) {
        return pl;
      }

      const nextPl = {
        ...pl,
        id: live.id || resolvedId,
        title: pl.title,
        thumbnail: live.thumbnail || pl.thumbnail,
        videoCount: live.videos.length,
        videos: live.videos,
      };

      if (!playlistsEqual(pl, nextPl)) {
        changedCount++;
        console.log(`Updated "${pl.title}" (${pl.id} -> ${nextPl.id}): ${pl.videos.length} -> ${nextPl.videos.length} videos`);
      }
      return nextPl;
    }),
  }));

  if (changedCount === 0) {
    console.log("All playlists are already up to date.");
    return;
  }

  const header = `export type Video = {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
};

export type Playlist = {
  id: string;
  title: string;
  thumbnail: string;
  videoCount: number;
  videos: Video[];
};

export type Channel = {
  id: string;
  name: string;
  icon: string;
  subscribers: string;
  playlists: Playlist[];
  description?: string;
  youtubeChannelHandle?: string;
};

export const channelsData: Channel[] = ${JSON.stringify(updatedChannels, null, 2)};
`;

  fs.writeFileSync(dataFilePath, header, "utf8");
  console.log(`Updated ${changedCount} playlist change(s) in src/data.ts`);
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
