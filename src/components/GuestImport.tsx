"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { importGuestAction } from "@/app/actions";
import { GUEST_LIMIT } from "@/config/app";
import { guestPayload } from "@/domain/guest";
import { saveGuest, useGuest } from "./guestStore";
import { ErrorNote } from "./Page";

/** Sits on an empty collection, so saved progress moves over right after signup, or later if that failed. */
export function GuestImport({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const progress = useGuest();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);
  const ready = progress?.done.length === GUEST_LIMIT;

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    importGuestAction(guestPayload(progress)).then((result) => {
      if (!result.ok) return setError(result.message);
      saveGuest(null);
      router.refresh();
    }, () => setError("You seem to be offline. Reload the page to bring over your first three."));
  }, [ready, progress, router]);

  if (error) return <div className="grid gap-8"><ErrorNote>{error}</ErrorNote>{children}</div>;
  if (progress === null || ready) return <p role="status" className="waiting py-24 text-center font-display text-4xl">Setting up your shelf</p>;
  if (progress.picks.length === 0) return children;
  return (
    <div className="grid gap-8">
      <p className="rounded-[14px] bg-mist px-5 py-4 text-lg">You’re partway through your first three. <Link href="/try" className="link">Finish ranking them</Link></p>
      {children}
    </div>
  );
}
