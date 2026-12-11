import { NextResponse } from "next/server";
import { LIBRARY_COOKIE } from "@/lib/library";

export async function POST(request: Request) {
  const res = NextResponse.redirect(new URL("/library", request.url), 303);
  res.cookies.delete(LIBRARY_COOKIE);
  return res;
}
