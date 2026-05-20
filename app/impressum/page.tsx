import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("impressum");
  return { title: t("title"), description: t("subtitle") };
}

const cardStyle = {
  background: "var(--card-bg)",
  border: "1px solid var(--card-border)",
} as const;

export default async function ImpressumPage() {
  const t = await getTranslations("impressum");

  return (
    <PageLayout title={t("title")} subtitle={t("subtitle")} eyebrow={t("eyebrow")}>
      <AnimateOnScroll>
        <div className="space-y-10">
          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("companyTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("companyName")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("companyAddress")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("companyCountry")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("representativeTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("representativeName")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("contactTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("contactPhone")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("contactEmail")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("registerTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("registerCourt")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("registerNumber")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("vatTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("vatDescription")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("vatNumber")}</p>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("responsibleTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("responsibleName")}</p>
            <p className="text-lg leading-relaxed text-muted">{t("responsibleAddress")}</p>
          </div>

          <div className="legal-section page-content-block space-y-6 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("disclaimerTitle")}</h2>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">{t("disclaimerContentTitle")}</h3>
              <p className="text-lg leading-relaxed text-muted">{t("disclaimerContentText")}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">{t("disclaimerLinksTitle")}</h3>
              <p className="text-lg leading-relaxed text-muted">{t("disclaimerLinksText")}</p>
            </div>
          </div>

          <div className="legal-section page-content-block space-y-2 rounded-2xl p-6" style={cardStyle}>
            <h2 className="text-xl font-bold text-foreground">{t("copyrightTitle")}</h2>
            <p className="text-lg leading-relaxed text-muted">{t("copyrightText")}</p>
          </div>
        </div>
      </AnimateOnScroll>
    </PageLayout>
  );
}
