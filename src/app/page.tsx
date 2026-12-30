import { redirect } from "next/navigation";

/** Home is Discover for everyone, signed in or not. */
export default function Home() {
  redirect("/find");
}
