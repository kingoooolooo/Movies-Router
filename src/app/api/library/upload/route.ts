import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isRequestAuthed, isSupportedFile, libraryDir } from "@/lib/library";

export async function POST(request: Request) {
  if (!isRequestAuthed(request)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || !isSupportedFile(file.name)) {
    return NextResponse.redirect(new URL("/library?upload=invalid", request.url), 303);
  }

  const dir = libraryDir();
  await fs.mkdir(dir, { recursive: true });

  const safeName = path.basename(file.name).replace(/[<>:"/\\|?*]/g, "_");
  let target = path.join(dir, safeName);
  try {
    await fs.access(target);
    const ext = path.extname(safeName);
    const base = safeName.slice(0, -ext.length);
    target = path.join(dir, `${base}-${Date.now()}${ext}`);
  } catch {
    // Target is free to use.
  }

  await fs.writeFile(target, Buffer.from(await file.arrayBuffer()));
  return NextResponse.redirect(new URL("/library?upload=ok", request.url), 303);
}
