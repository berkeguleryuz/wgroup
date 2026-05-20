import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("socialResponsibility");
  return { title: t("title"), description: t("subtitle") };
}

export default function Page() {
  return <Content />;
}
