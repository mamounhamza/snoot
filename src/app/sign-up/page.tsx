import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { AuthPage } from "@/components/AuthPage";
import { currentUser } from "@/server/session";

export const metadata: Metadata = { title: "Create an account" };

export default async function SignUpPage() {
  if (await currentUser()) redirect("/collection");
  return (
    <AuthPage title="Create your account" line="Free, and it takes a minute." slug="guerlain-shalimar-edp">
      <AuthForm mode="sign-up" />
    </AuthPage>
  );
}
