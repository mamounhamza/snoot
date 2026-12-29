import type { Metadata } from "next";
import Link from "next/link";
import { PosterNote } from "@/components/fragrance/PosterNote";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <PosterNote title="Nothing on this shelf" bottle="empty-three">
      <p>The page doesn’t exist, or its owner keeps it private.</p>
      <Link href="/" className="btn btn-main">Go to the start</Link>
    </PosterNote>
  );
}
