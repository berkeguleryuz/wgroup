import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("whatWeDo");
  return { title: t("title"), description: t("description") };
}

export default function Page() {
  return <Content />;
}
