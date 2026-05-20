import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("wdigilabPage");
  return {
    title: `W-DigiLab — ${t("subtitle")}`,
    description: t("intro"),
    openGraph: {
      title: `W-DigiLab — Digital Systems & AI Solutions | WGroup`,
      description: t("intro"),
    },
  };
}

export default function Page() {
  return <Content />;
}
