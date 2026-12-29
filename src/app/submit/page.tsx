import type { Metadata } from "next";
import { Bottle } from "@/components/Bottle";
import { SubmitForm } from "@/components/SubmitForm";
import { fieldOf } from "@/domain/palette";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add a missing fragrance" };

/** Any name draws a bottle. This one has nothing to do with what you add. */
const PICTURE = "missing-bottle";

export default async function SubmitPage({ searchParams }: PageProps<"/submit">) {
  await requireUser();
  const { name } = await searchParams;
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-20 pt-6 md:grid-cols-[1fr_0.8fr] md:gap-16 md:px-8 md:pt-12">
      <div>
        <h1 className="text-5xl md:text-7xl">Add a missing fragrance</h1>
        <p className="mb-8 mt-3 text-lg text-soft">You can use it right away. Only you will see it until we’ve checked it.</p>
        <SubmitForm startName={typeof name === "string" ? name.slice(0, 80) : ""} />
      </div>
      <div aria-hidden="true" style={{ background: fieldOf(PICTURE) }} className="hidden items-end justify-center overflow-hidden rounded-[28px] md:flex">
        <Bottle slug={PICTURE} height={480} />
      </div>
    </div>
  );
}
