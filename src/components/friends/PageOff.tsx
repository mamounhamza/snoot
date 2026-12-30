import Link from "next/link";
import { EmptyShelf } from "../Page";

/** Friends need to see who follows them, so this whole part of the app asks for a public page. */
export function PageOff() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 md:px-8">
      <EmptyShelf title="Turn on your page first">
        <p>Friends find each other by their pages. Yours shows your name and ranked list to anyone with the link, never your email, notes or prices.</p>
        <Link href="/settings#public" className="btn btn-main">Turn on my page</Link>
      </EmptyShelf>
    </div>
  );
}
