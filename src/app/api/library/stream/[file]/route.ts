import { libraryFileResponse } from "@/lib/library";

export async function GET(
  request: Request,
  ctx: RouteContext<"/api/library/stream/[file]">,
) {
  const { file } = await ctx.params;
  return libraryFileResponse(request, file, false);
}
