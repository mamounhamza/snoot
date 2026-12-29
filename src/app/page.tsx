import Link from "next/link";
import { redirect } from "next/navigation";
import { Bottle } from "@/components/Bottle";
import { currentUser } from "@/server/session";

/** Two real catalog entries, shown as an example question and not as a result. */
const EXAMPLE = [
  { slug: "tom-ford-tobacco-vanille-edp", name: "Tobacco Vanille" },
  { slug: "le-labo-santal-33-edp", name: "Santal 33" },
];

export default async function Home() {
  if (await currentUser()) redirect("/collection");
  return (
    <div className="mx-auto grid w-full max-w-5xl items-center gap-10 px-4 pb-16 pt-6 md:min-h-[80dvh] md:grid-cols-2 md:gap-16">
      <div className="md:order-2">
        <div className="grid grid-cols-2 items-end">
          {EXAMPLE.map((scent, index) => (
            <div key={scent.slug} className="text-center">
              <span className={`block ${index === 0 ? "lit" : ""}`}>
                <Bottle slug={scent.slug} height={300} className="mx-auto h-[min(230px,28dvh)] w-auto md:h-[min(300px,48dvh)]" />
              </span>
              <div className="plank" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-semibold">{scent.name}</p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h1 className="text-[2.6rem] md:text-6xl">This one, or that one?</h1>
        <p className="mt-5 max-w-md text-lg text-smoke">
          Rank every fragrance you own by choosing between two at a time. Then see which scents other owners prefer.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/try" className="btn btn-lamp">Rank three now</Link>
          <Link href="/sign-up" className="link">Create an account</Link>
        </div>
      </div>
    </div>
  );
}
