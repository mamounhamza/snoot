import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage() {
  if (await currentUser()) redirect("/collection");
  return (
    <AuthPage title="Welcome back" line="Your bottles missed you. Probably." slug="tom-ford-black-orchid-edp">
      <AuthForm mode="sign-in" />
    </AuthPage>
  );
}
