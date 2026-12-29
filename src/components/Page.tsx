import type { ReactNode } from "react";

export function Page({ title, intro, action, wide = false, children }: {
  title: string; intro?: ReactNode; action?: ReactNode; wide?: boolean; children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full ${wide ? "max-w-5xl" : "max-w-2xl"} px-4 pb-16 pt-5 md:pt-12`}>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="min-w-0">
          <h1 className="text-4xl md:text-5xl">{title}</h1>
          {intro && <p className="mt-2 max-w-prose text-smoke">{intro}</p>}
        </div>
        {action}
      </header>
      {children}
    </div>
  );
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return <p role="alert" className="border-l-4 border-rosewood bg-alcove px-4 py-3 text-rosewood">{children}</p>;
}

/** An empty shelf with a way forward. */
export function EmptyShelf({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="text-center">
      <div aria-hidden="true" className="mx-auto mb-8 max-w-xs">
        <div className="flex h-24 items-end justify-center gap-10">
          {[56, 76, 62].map((height) => (
            <span key={height} style={{ height }} className="w-11 border-2 border-b-0 border-dashed border-edge" />
          ))}
        </div>
        <div className="plank" />
      </div>
      <h2 className="text-2xl">{title}</h2>
      <div className="mx-auto mt-3 flex max-w-sm flex-col items-center gap-5 text-smoke">{children}</div>
    </div>
  );
}
