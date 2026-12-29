import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { SubmitForm } from "@/components/SubmitForm";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add a missing fragrance" };

export default async function SubmitPage({ searchParams }: PageProps<"/submit">) {
  await requireUser();
  const { name } = await searchParams;
  return (
    <Page title="Add a missing fragrance" intro="You can use it right away. Only you will see it until we’ve checked it.">
      <SubmitForm startName={typeof name === "string" ? name.slice(0, 80) : ""} />
    </Page>
  );
}
