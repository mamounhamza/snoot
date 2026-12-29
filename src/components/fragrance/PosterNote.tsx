import type { ReactNode } from "react";
import { Bottle } from "@/components/Bottle";
import { fieldOf } from "@/domain/palette";

/** A full screen for dead ends. The bottle has tipped over, which is the whole joke. */
export function PosterNote({ title, bottle, children }: { title: string; bottle: string; children: ReactNode }) {
  return (
    <div style={{ background: fieldOf(bottle) }} className="relative flex min-h-[max(600px,calc(100svh-100px))] flex-col overflow-hidden pt-10 md:pt-16">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 md:px-8">
        <h1 className="max-w-4xl text-6xl leading-[0.9] md:text-8xl lg:text-9xl">{title}</h1>
        <div className="mt-6 flex max-w-sm flex-col items-start gap-6 text-lg">{children}</div>
      </div>
      {/* Turned on its side and pushed down by the empty part of its frame, so the glass touches the floor. */}
      <div aria-hidden="true" className="absolute -bottom-16 right-2 md:-bottom-24 md:right-[8%]">
        <Bottle eager slug={bottle} height={400} className="h-[270px] w-auto rotate-90 md:h-[400px]" />
      </div>
    </div>
  );
}
