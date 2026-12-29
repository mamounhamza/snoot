import type { ReactNode } from "react";
import { fieldOf } from "@/domain/palette";
import { Bottle } from "./Bottle";

/** One whole color with a bottle on it, and the form on white. Side by side on wide screens. */
export function AuthPage({ title, line, slug, children }: { title: string; line: string; slug: string; children: ReactNode }) {
  return (
    <div className="grid md:min-h-[calc(100dvh-4rem)] md:grid-cols-2">
      <div style={{ background: fieldOf(slug) }} className="relative h-60 overflow-hidden px-4 pt-7 md:h-auto md:min-h-[44rem] md:pl-[max(2rem,calc(50vw-34rem))] md:pt-14">
        <div className="relative z-10 max-w-[60%] md:max-w-none">
          <h1 className="text-[clamp(2rem,11.5vw,3rem)] md:text-7xl">{title}</h1>
          <p className="mt-3 md:mt-5 md:text-xl">{line}</p>
        </div>
        <div aria-hidden="true" className="absolute -right-6 bottom-0 md:right-6">
          <span className="md:hidden"><Bottle slug={slug} height={226} /></span>
          <span className="hidden md:block"><Bottle slug={slug} height={410} /></span>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-col justify-center px-4 py-10 md:px-8">{children}</div>
    </div>
  );
}
