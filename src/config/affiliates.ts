export interface AffiliateLink {
  retailer: string;
  url: string;
}

/**
 * Shop links by fragrance slug. Empty means nothing is shown anywhere.
 * Example: "dior-sauvage-edt": [{ retailer: "Shop name", url: "https://..." }]
 *
 * Ranking and voting code must never import this file. A unit test checks that.
 */
const links: Record<string, AffiliateLink[]> = {};

export function affiliateLinksFor(slug: string): AffiliateLink[] {
  return links[slug] ?? [];
}
