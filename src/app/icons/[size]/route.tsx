import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/** The icon sizes phones ask for, drawn from the one SVG at build time. */
const SIZES = [180, 192, 512];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SIZES.map((size) => ({ size: String(size) }));
}

export async function GET(_request: Request, { params }: RouteContext<"/icons/[size]">) {
  const size = Number((await params).size);
  const svg = await readFile(path.join(process.cwd(), "src/app/icon.svg"), "base64");
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img src={`data:image/svg+xml;base64,${svg}`} width={size} height={size} />,
    { width: size, height: size },
  );
}
