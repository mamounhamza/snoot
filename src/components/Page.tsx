import type { ReactNode } from "react";
import { Bottle } from "./Bottle";

export function Page({ title, intro, action, wide = false, children }: {
  title: string; intro?: ReactNode; action?: ReactNode; wide?: boolean; children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full ${wide ? "max-w-6xl" : "max-w-3xl"} px-4 pb-20 pt-6 md:px-8 md:pt-12`}>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h1 className="text-5xl md:text-7xl">{title}</h1>
          {intro && <p className="mt-3 max-w-prose text-lg text-soft">{intro}</p>}
        </div>
        {action}
      </header>
      {children}
    </div>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return <p role="alert" className="rounded-[14px] border-[1.5px] border-alarm bg-paper px-4 py-3 text-alarm">{children}</p>;
}

/** Nothing here yet, with a way forward. The three bottles are only decoration. */
export function EmptyShelf({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-[#ffb0d2] text-center">
      <div aria-hidden="true" className="flex h-44 items-end justify-center gap-3 bg-[#ffd84a] md:h-56">
        {["empty-one", "empty-three", "empty-six"].map((name, index) => <Bottle key={name} slug={name} height={index === 1 ? 170 : 130} />)}
      </div>
      <div className="px-5 py-10">
        <h2 className="text-4xl">{title}</h2>
        <div className="mx-auto mt-4 flex max-w-sm flex-col items-center gap-6 text-lg">{children}</div>
      </div>
    </div>
  );
}
