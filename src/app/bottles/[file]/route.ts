import { bottleSvg } from "@/server/bottle";

/**
 * Serves one bottle as a picture. The drawings stay on the server, so 200 of them don't
 * have to be downloaded with every page. The address is public and shows nothing private:
 * an unknown name just gets an abstract bottle.
 */
export async function GET(request: Request, { params }: RouteContext<"/bottles/[file]">) {
  const slug = /^([a-z0-9-]{1,200})\.svg$/.exec((await params).file)?.[1];
  if (!slug) return new Response("Not found", { status: 404 });
  return new Response(bottleSvg(slug, new URL(request.url).searchParams.has("small")), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}
