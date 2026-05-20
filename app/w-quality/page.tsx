import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Content from "./_content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("wqualityPage");
  return {
    title: `W-Quality — ${t("subtitle")}`,
    description: t("intro"),
    openGraph: {
      title: `W-Quality — Industrial Consulting & Audit | WGroup`,
      description: t("intro"),
    },
  };
}

export default function Page() {
  return <Content />;
}
