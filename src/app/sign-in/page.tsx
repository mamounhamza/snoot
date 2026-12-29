import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  if (await currentUser()) redirect("/collection");
  return (
    <div className="mx-auto w-full max-w-md px-4 pb-16 pt-10">
      <h1 className="mb-8 text-4xl">Welcome back</h1>
      <AuthForm mode="sign-in" />
    </div>
  );
}
