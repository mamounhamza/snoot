"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { app } from "@/config/app";
import { AccountIcon, AddIcon, FindIcon, FriendsIcon, ShelfIcon, VersusIcon, SnootMark, WearIcon } from "./icons";

const LINKS = [
  { href: "/find", text: "Discover", Icon: FindIcon, also: ["/dupes", "/ask", "/fragrances", "/houses"] },
  { href: "/collection", text: "Collection", Icon: ShelfIcon, also: ["/rank", "/share", "/taste", "/wishlist", "/lists", "/layers"] },
  { href: "/add", text: "Add", Icon: AddIcon, also: ["/submit"] },
  { href: "/friends", text: "Friends", Icon: FriendsIcon, also: ["/u"] },
  { href: "/wear", text: "Wear", Icon: WearIcon, also: [] },
];
/** Five tabs fit on a phone. There, matchups are one of the ways to discover. */
const MATCHUPS = { href: "/matchups", text: "Matchups", Icon: VersusIcon, also: [] };

export function Navigation({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  const isIn = (href: string) => path === href || path.startsWith(`${href}/`);
  const current = (link: (typeof LINKS)[number]) => ([link.href, ...link.also].some(isIn) ? "page" : undefined);
  const plain = "flex min-h-11 items-center whitespace-nowrap rounded-full px-1.5 font-semibold min-[360px]:px-3 hover:bg-mist aria-[current]:bg-ink aria-[current]:text-paper";

  return (
    <>
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-1 px-4 md:px-8">
        <Link href="/find" className="flex min-h-11 items-center gap-2.5 font-display text-[2rem] leading-none">
          <span className={signedIn ? "" : "hidden min-[420px]:block"}><SnootMark size={34} /></span>{app.name}
        </Link>
        <nav aria-label="Main" className="flex items-center min-[360px]:gap-1">
          {signedIn ? (
            <>
              <div className="hidden gap-1 md:flex">
                {[...LINKS, MATCHUPS].map((link) => <Link key={link.href} href={link.href} aria-current={current(link)} className={plain}>{link.text}</Link>)}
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

/** The ways to find something new. */
export function DiscoverTabs() {
  const path = usePathname();
  return (
    <nav aria-label="Discover" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0">
      {[["/find", "Notes"], ["/dupes", "Dupes"], ["/ask", "Ask Nez"], ["/matchups", "Matchups"], ["/fragrances", "All"]].map(([href, text]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="tag flex-none whitespace-nowrap px-3 min-[360px]:px-4">{text}</Link>
      ))}
    </nav>
  );
}

export function FriendsTabs() {
  const path = usePathname();
  return (
    <nav aria-label="Friends" className="mb-6 flex gap-2">
      {[["/friends", "Latest"], ["/friends/board", "Board"], ["/friends/people", "People"]].map(([href, text]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className="tag whitespace-nowrap">{text}</Link>
      ))}
    </nav>
  );
}
