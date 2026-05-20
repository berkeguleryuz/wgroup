import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("agb");
  return { title: t("title"), description: t("subtitle") };
}

const cardStyle = {
  background: "var(--card-bg)",
  border: "1px solid var(--card-border)",
} as const;

const sections = [
  { titleKey: "scopeTitle", textKey: "scopeText" },
  { titleKey: "contractTitle", textKey: "contractText" },
  { titleKey: "servicesTitle", textKey: "servicesText" },
  { titleKey: "pricesTitle", textKey: "pricesText" },
  { titleKey: "liabilityTitle", textKey: "liabilityText" },
  { titleKey: "dataProtectionTitle", textKey: "dataProtectionText" },
  { titleKey: "finalTitle", textKey: "finalText" },
  { titleKey: "severabilityTitle", textKey: "severabilityText" },
] as const;

export default async function AGBPage() {
  const t = await getTranslations("agb");

  return (
    <PageLayout title={t("title")} subtitle={t("subtitle")} eyebrow={t("eyebrow")}>
      <AnimateOnScroll>
        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.titleKey} className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
              <h2 className="text-xl font-bold text-foreground">{t(section.titleKey)}</h2>
              <p className="text-lg leading-relaxed text-muted">{t(section.textKey)}</p>
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </PageLayout>
  );
}
