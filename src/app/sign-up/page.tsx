import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Create an account" };

export default async function SignUpPage() {
  if (await currentUser()) redirect("/collection");
  return (
    <div className="mx-auto w-full max-w-md px-4 pb-16 pt-10">
      <h1 className="mb-8 text-4xl">Create your account</h1>
      <AuthForm mode="sign-up" />
    </div>
  );
}
