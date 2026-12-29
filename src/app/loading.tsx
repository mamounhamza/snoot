/** Empty places on a shelf, so the page keeps its shape while it loads. */
export default function Loading() {
  return (
    <div role="status" className="mx-auto w-full max-w-2xl px-4 pt-14">
      <span className="sr-only">Loading</span>
      <div className="waiting flex items-end justify-around">
        {[110, 150, 124].map((height) => <span key={height} style={{ height }} className="w-16 bg-alcove" />)}
      </div>
      <div className="plank" />
    </div>
  );
}
