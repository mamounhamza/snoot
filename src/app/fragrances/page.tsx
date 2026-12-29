import type { Metadata } from "next";
import { CatalogList } from "@/components/CatalogList";
import { Page } from "@/components/Page";
import { getDb } from "@/db/client";
import { listFragrances } from "@/server/fragrances";
import { toScent } from "@/server/scent";

export const metadata: Metadata = {
  title: "All fragrances",
  description: "Browse designer, niche and Middle Eastern fragrances, and compare any two.",
  alternates: { canonical: "/fragrances" },
};

export default async function CatalogPage() {
  const scents = await listFragrances(getDb(), null);
  return (
    <Page title="All fragrances">
      <CatalogList scents={scents.map((scent) => ({ ...toScent(scent), segment: scent.segment }))} />
    </Page>
  );
}
