import type { Metadata } from "next";
import Link from "next/link";
import { Swatch } from "@/components/Bottle";
import { PhotoCredit } from "@/components/PhotoCredit";
import { getDb } from "@/db/client";
import { bottlePhotos } from "@/domain/photos";
import { listFragrances } from "@/server/fragrances";

const title = "Photo credits";
const description = "The photographers who shared the real bottle photos shown here.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/credits" }, openGraph: { title, description, url: "/credits" } };

export default async function CreditsPage() {
  const bySlug = new Map((await listFragrances(getDb(), null)).map((fragrance) => [fragrance.slug, fragrance]));
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 md:px-8 md:pt-16">
      <h1 className="text-6xl leading-[0.9] md:text-8xl">Photo credits</h1>
      <p className="mt-4 max-w-prose text-lg text-soft">
        These bottles are real photos that people shared under open licenses. Our cutouts keep the license of the photo they came from. Every other bottle is our own drawing.
      </p>
      <ul className="mt-8 border-t border-line">
        {bottlePhotos.map(({ slug }) => {
          const scent = bySlug.get(slug);
          return scent && (
            <li key={slug} className="flex items-center gap-4 border-b border-line py-4">
              <Swatch slug={slug} size={88} />
              <div className="min-w-0">
                <h2 className="text-2xl"><Link href={`/fragrances/${slug}`} className="link">{scent.brand} {scent.name}</Link></h2>
                <PhotoCredit slug={slug} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
