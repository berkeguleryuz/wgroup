import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";
import BlogListClient from "@/components/blog/BlogListClient";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("blog");
  return { title: t("title"), description: t("eyebrow") };
}

export default async function BlogPage() {
  const t = await getTranslations("blog");

  return (
    <PageLayout title={t("title")} eyebrow={t("eyebrow")} titleHighlight={t("titleHighlight")}>
      <AnimateOnScroll selector=".blog-card">
        <BlogListClient />
      </AnimateOnScroll>
    </PageLayout>
  );
}
