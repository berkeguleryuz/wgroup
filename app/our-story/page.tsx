import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("socialResponsibility");
  const title = `${t("title")} ${t("titleHighlight")}`;
  const description = t("subtitle");
  return {
    title,
    description,
    openGraph: { title: `${title} | WGroup GmbH`, description },
  };
}

export default function Page() {
  return <Content />;
}
