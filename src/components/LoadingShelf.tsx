/** Plain blocks as tall as the screen, so the footer never shows and then jumps away. */
export function LoadingShelf() {
  return (
    <div role="status" className="mx-auto min-h-dvh w-full max-w-3xl px-4 pt-12">
      <span className="sr-only">Loading</span>
      <div className="waiting grid gap-4">
        <span className="h-14 w-2/3 rounded-[14px] bg-mist" />
        <span className="h-56 rounded-[28px] bg-mist" />
        <span className="h-16 rounded-[14px] bg-mist" />
        <span className="h-16 rounded-[14px] bg-mist" />
      </div>
    </div>
  );
}
