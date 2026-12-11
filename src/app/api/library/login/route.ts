import { NextResponse } from "next/server";
import { checkLibraryPassword, LIBRARY_COOKIE, libraryTokenValue } from "@/lib/library";

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const back = new URL("/library", request.url);

  if (!checkLibraryPassword(password)) {
    back.searchParams.set("error", "1");
    return NextResponse.redirect(back, 303);
  }

  const token = libraryTokenValue();
  const res = NextResponse.redirect(new URL("/library", request.url), 303);
  if (token) {
    res.cookies.set(LIBRARY_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return res;
}
