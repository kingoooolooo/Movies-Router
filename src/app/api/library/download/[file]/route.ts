import { libraryFileResponse } from "@/lib/library";

export async function GET(
  request: Request,
  ctx: RouteContext<"/api/library/download/[file]">,
) {
  const { file } = await ctx.params;
  return libraryFileResponse(request, file, true);
}
