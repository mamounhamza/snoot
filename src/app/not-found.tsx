import type { Metadata } from "next";
import Link from "next/link";
import { EmptyShelf } from "@/components/Page";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <div className="px-4 py-20">
      <h1 className="sr-only">Page not found</h1>
      <EmptyShelf title="Nothing on this shelf">
        <p>The page doesn’t exist, or its owner keeps it private.</p>
        <Link href="/" className="btn btn-main">Go to the start</Link>
      </EmptyShelf>
    </div>
  );
}
