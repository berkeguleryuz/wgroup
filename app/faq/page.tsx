import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("faq");
  const title = `${t("title")} ${t("titleHighlight")}`;
  const description = "Answers to common questions about WGroup GmbH services, divisions WQuality, WDigiLab and WStudio, and our consulting approach.";
  return {
    title,
    description,
    openGraph: { title: `${title} | WGroup GmbH`, description },
  };
}

export default function Page() {
  return <Content />;
}
