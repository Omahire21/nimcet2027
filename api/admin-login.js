import crypto from "node:crypto";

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

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a), "utf8");
  const bufB = Buffer.from(String(b), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  const expectedUser = process.env.ADMIN_USERNAME;
  const expectedPass = process.env.ADMIN_PASSWORD;

  if (!expectedUser || !expectedPass) {
    return sendJson(res, 503, {
      ok: false,
      error: "Admin credentials are not configured on the server. Set ADMIN_USERNAME and ADMIN_PASSWORD.",
    });
  }

  const body = await readJsonBody(req);
  const username = typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!username || !password) {
    return sendJson(res, 400, { ok: false, error: "Username and password are required." });
  }

  if (!safeEqual(username, expectedUser) || !safeEqual(password, expectedPass)) {
    return sendJson(res, 401, { ok: false, error: "Invalid username or password." });
  }

  const secret = process.env.ADMIN_SESSION_SECRET || expectedPass;
  const issuedAt = Date.now().toString();
  const sig = crypto.createHmac("sha256", secret).update(`${username}:${issuedAt}`).digest("hex");

  return sendJson(res, 200, {
    ok: true,
    token: `${issuedAt}.${sig}`,
  });
}
