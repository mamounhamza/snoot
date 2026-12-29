"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { app } from "@/config/app";
import { AccountIcon, AddIcon, FindIcon, ShelfIcon, VersusIcon, WearIcon } from "./icons";

const LINKS = [
  { href: "/collection", text: "Collection", Icon: ShelfIcon, also: ["/rank", "/share", "/taste"] },
  { href: "/find", text: "Discover", Icon: FindIcon, also: ["/dupes", "/fragrances"] },
  { href: "/add", text: "Add", Icon: AddIcon, also: ["/submit"] },
  { href: "/matchups", text: "Matchups", Icon: VersusIcon, also: [] },
  { href: "/wear", text: "Wear", Icon: WearIcon, also: [] },
];

export function Navigation({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  const isIn = (href: string) => path === href || path.startsWith(`${href}/`);
  const current = (link: (typeof LINKS)[number]) => ([link.href, ...link.also].some(isIn) ? "page" : undefined);
  const plain = "flex min-h-11 items-center rounded-full px-3 font-semibold hover:bg-mist aria-[current]:bg-ink aria-[current]:text-paper";

  return (
    <>
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 md:px-8">
        <Link href="/" className="flex min-h-11 items-center font-display text-[2rem] leading-none">{app.name}</Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          {signedIn ? (
            <>
              <div className="hidden gap-1 md:flex">
                {LINKS.map((link) => <Link key={link.href} href={link.href} aria-current={current(link)} className={plain}>{link.text}</Link>)}
              </div>
              <Link href="/settings" aria-label="Account" aria-current={isIn("/settings") ? "page" : undefined} className={`${plain} min-w-11 justify-center`}><AccountIcon /></Link>
            </>
          ) : (
            <>
              <Link href="/find" aria-current={isIn("/find") ? "page" : undefined} className={plain}>Discover</Link>
              <Link href="/dupes" aria-current={isIn("/dupes") ? "page" : undefined} className={plain}>Dupes</Link>
              <Link href="/sign-in" aria-current={isIn("/sign-in") ? "page" : undefined} className={plain}>Sign in</Link>
            </>
          )}
        </nav>
      </header>
      {signedIn && (
        <nav aria-label="Tabs" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
          <ul className="grid grid-cols-5">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={current(link)}
                  className="group flex min-h-16 flex-col items-center justify-center gap-0.5 text-[13px] text-soft aria-[current]:font-semibold aria-[current]:text-ink">
                  <span className={`flex h-8 w-12 items-center justify-center rounded-full ${link.href === "/add" ? "bg-ink text-paper" : "group-aria-[current]:bg-[#ffd84a]"}`}><link.Icon /></span>
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

/** The three ways to find something new. */
export function DiscoverTabs() {
  const path = usePathname();
  return (
    <nav aria-label="Discover" className="mb-6 flex flex-wrap gap-2">
      {[["/find", "By notes"], ["/dupes", "Dupes"], ["/fragrances", "Everything"]].map(([href, text]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="tag">{text}</Link>
      ))}
    </nav>
  );
}
