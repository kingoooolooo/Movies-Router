import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { cookies } from "next/headers";

export const LIBRARY_COOKIE = "library_token";

const SUPPORTED: Record<string, { type: string; playable: boolean }> = {
  ".mp4": { type: "video/mp4", playable: true },
  ".m4v": { type: "video/mp4", playable: true },
  ".webm": { type: "video/webm", playable: true },
  ".mov": { type: "video/quicktime", playable: true },
  ".mkv": { type: "video/x-matroska", playable: false },
};

export interface LibraryItem {
  fileName: string;
  title: string;
  size: number;
  ext: string;
  playable: boolean;
}

export function libraryDir() {
  return process.env.MEDIA_LIBRARY_DIR
    ? path.resolve(process.env.MEDIA_LIBRARY_DIR)
    : path.join(process.cwd(), "media-library");
}

export function isSupportedFile(fileName: string) {
  return path.extname(fileName).toLowerCase() in SUPPORTED;
}

function authToken() {
  const password = process.env.LIBRARY_PASSWORD;
  if (!password) return null;
  return createHash("sha256").update(`movies-router:${password}`).digest("hex");
}

export function checkLibraryPassword(password: string) {
  const expected = process.env.LIBRARY_PASSWORD;
  return Boolean(expected) && password === expected;
}

export function libraryTokenValue() {
  return authToken();
}

export async function isLibraryAuthed() {
  const token = authToken();
  if (!token) return true;
  const store = await cookies();
  return store.get(LIBRARY_COOKIE)?.value === token;
}

export function isRequestAuthed(request: Request) {
  const token = authToken();
  if (!token) return true;
  const cookie = request.headers.get("cookie") ?? "";
  return cookie
    .split(";")
    .map((part) => part.trim())
    .some((part) => part === `${LIBRARY_COOKIE}=${token}`);
}

export function resolveLibraryFile(fileName: string) {
  const decoded = decodeURIComponent(fileName);
  if (decoded !== path.basename(decoded) || !isSupportedFile(decoded)) return null;
  const dir = libraryDir();
  const full = path.join(dir, decoded);
  if (!full.startsWith(dir + path.sep)) return null;
  return full;
}

function toTitle(fileName: string) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = units[0];
  for (const next of units) {
    unit = next;
    if (value < 1024) break;
    value /= 1024;
  }
  return `${value.toFixed(value >= 100 ? 0 : 1)} ${unit}`;
}

export async function listLibraryItems(): Promise<LibraryItem[]> {
  const dir = libraryDir();
  await fs.mkdir(dir, { recursive: true });
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const items: LibraryItem[] = [];
  for (const entry of entries) {
    if (!entry.isFile() || !isSupportedFile(entry.name)) continue;
    const stat = await fs.stat(path.join(dir, entry.name));
    const ext = path.extname(entry.name).toLowerCase();
    items.push({
      fileName: entry.name,
      title: toTitle(entry.name),
      size: stat.size,
      ext,
      playable: SUPPORTED[ext].playable,
    });
  }
  return items.sort((a, b) => a.title.localeCompare(b.title));
}

export async function libraryFileResponse(
  request: Request,
  fileName: string,
  download: boolean,
) {
  if (!isRequestAuthed(request)) {
    return new Response("Unauthorized", { status: 401 });
  }
  const full = resolveLibraryFile(fileName);
  if (!full) return new Response("Not found", { status: 404 });

  let stat;
  try {
    stat = await fs.stat(/*turbopackIgnore: true*/ full);
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const ext = path.extname(full).toLowerCase();
  const contentType = SUPPORTED[ext].type;
  const safeName = path.basename(full).replace(/"/g, "");
  const headers = new Headers({
    "Content-Type": contentType,
    "Accept-Ranges": "bytes",
    "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${safeName}"`,
  });

  const range = request.headers.get("range");
  if (range && !download) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      const start = match[1] ? Number(match[1]) : 0;
      const end = match[2] ? Number(match[2]) : stat.size - 1;
      if (start > end || start >= stat.size) {
        return new Response(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${stat.size}` },
        });
      }
      headers.set("Content-Range", `bytes ${start}-${end}/${stat.size}`);
      headers.set("Content-Length", String(end - start + 1));
      const stream = Readable.toWeb(createReadStream(/*turbopackIgnore: true*/ full, { start, end }));
      return new Response(stream as ReadableStream, { status: 206, headers });
    }
  }

  headers.set("Content-Length", String(stat.size));
  const stream = Readable.toWeb(createReadStream(/*turbopackIgnore: true*/ full));
  return new Response(stream as ReadableStream, { status: 200, headers });
}
