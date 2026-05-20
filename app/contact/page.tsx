import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contact");
  const title = `${t("title")} ${t("titleHighlight")}`;
  const description = "Reach the WGroup GmbH team for industrial consulting, AI-driven quality systems and digital transformation projects.";
  return {
    title,
    description,
    openGraph: { title: `${title} | WGroup GmbH`, description },
  };
}

export default function Page() {
  return <Content />;
}
