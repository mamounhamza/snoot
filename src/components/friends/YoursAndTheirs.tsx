import Link from "next/link";
import type { ReactNode } from "react";
import { formatScore } from "@/domain/ranking";
import type { Person } from "@/server/friends";
import { WantButton } from "../find/WantButton";
import { ListTags } from "../lists/ListTags";
import { PassOn } from "./PassOn";

/** What the people you follow gave it, and everything you can do with it yourself. */
export function YoursAndTheirs({ slug, name, wishlist, scores, friends, lists }: {
  slug: string; name: string;
  /** Null when it is already in the collection, where a wish makes no sense. */
  wishlist: { wanted: boolean } | null;
  scores: { person: Person; score: number }[]; friends: Person[]; lists: { id: string; title: string; on: boolean }[];
}) {
  const average = scores.reduce((sum, { score }) => sum + score, 0) / scores.length;
  return (
    <section aria-label="You and your friends" className="mx-auto w-full max-w-6xl px-4 pt-10 md:px-8 md:pt-14">
      {scores.length > 0 && (
        <div className="mb-10">
          <h2 className="text-4xl md:text-6xl">{scores.length === 1 ? `${scores[0].person.name} gave it ${formatScore(scores[0].score)}` : `Your friends say ${formatScore(average)}`}</h2>
          {scores.length > 1 && (
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-lg">
              {scores.map(({ person, score }) => <li key={person.id}><Link href={`/u/${person.handle}`} className="link">{person.name}</Link> {formatScore(score)}</li>)}
            </ul>
          )}
        </div>
      )}
      <div className="grid gap-10 md:grid-cols-3">
        {wishlist && <Part><h3 className="text-xl font-semibold">Not yours yet</h3><WantButton slug={slug} name={name} wanted={wishlist.wanted} /></Part>}
        <ListTags slug={slug} lists={lists} />
        {friends.length > 0 && <PassOn slug={slug} friends={friends} />}
      </div>
    </section>
  );
}

function Part({ children }: { children: ReactNode }) {
  return <div className="grid content-start gap-3">{children}</div>;
}
