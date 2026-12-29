"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { app } from "@/config/app";
import { AccountIcon, AddIcon, ShelfIcon, VersusIcon, WearIcon } from "./icons";

const LINKS = [
  { href: "/collection", text: "Collection", Icon: ShelfIcon },
  { href: "/matchups", text: "Matchups", Icon: VersusIcon },
  { href: "/add", text: "Add", Icon: AddIcon },
  { href: "/wear", text: "Wear", Icon: WearIcon },
  { href: "/settings", text: "Account", Icon: AccountIcon },
];

export function Navigation({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  const isCurrent = (href: string) => path === href || path.startsWith(`${href}/`);

  return (
    <>
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 pt-3">
        <Link href="/" className="flex min-h-11 items-center font-display text-2xl font-semibold">{app.name}</Link>
        {signedIn ? (
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {LINKS.map(({ href, text }) => (
              <Link key={href} href={href} aria-current={isCurrent(href) ? "page" : undefined}
                className="flex min-h-11 items-center px-3 text-smoke hover:text-linen aria-[current]:text-lamp">
                {text}
              </Link>
            ))}
          </nav>
        ) : (
          <nav aria-label="Main" className="flex items-center gap-4">
            <Link href="/fragrances" className="link">Browse</Link>
            <Link href="/sign-in" className="link">Sign in</Link>
          </nav>
        )}
      </header>
      {signedIn && (
        <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-edge bg-alcove pb-[env(safe-area-inset-bottom)] md:hidden">
          <ul className="grid grid-cols-5">
            {LINKS.map(({ href, text, Icon }) => (
              <li key={href}>
                <Link href={href} aria-current={isCurrent(href) ? "page" : undefined}
                  className="flex min-h-16 flex-col items-center justify-center gap-1 text-[13px] text-smoke aria-[current]:text-lamp">
                  <span className={href === "/add" ? "-mt-1 rounded-full bg-lamp p-0.5 text-cabinet" : ""}><Icon /></span>
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
