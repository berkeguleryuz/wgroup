import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("cookiePolicy");
  return { title: t("title"), description: t("subtitle") };
}

const cardStyle = {
  background: "var(--card-bg)",
  border: "1px solid var(--card-border)",
} as const;

export default async function CookiePolicyPage() {
  const t = await getTranslations("cookiePolicy");

  return (
    <PageLayout title={t("title")} subtitle={t("subtitle")} eyebrow={t("eyebrow")}>
      <AnimateOnScroll>
        <div className="space-y-10">
          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("whatTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("whatText")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("whichTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("whichText")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h3 className="text-lg font-semibold text-foreground">{t("necessaryTitle")}</h3>
            <p className="text-lg leading-relaxed text-muted">{t("necessaryText")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h3 className="text-lg font-semibold text-foreground">{t("analyticsTitle")}</h3>
            <p className="text-lg leading-relaxed text-muted">{t("analyticsText")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("manageTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("manageText")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("manageBrowsers")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("contactTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("contactText")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("contactEmail")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("contactPhone")}</p>
          </div>
        </div>
      </AnimateOnScroll>
    </PageLayout>
  );
}
