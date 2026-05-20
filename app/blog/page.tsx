import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";
import BlogListClient from "@/components/blog/BlogListClient";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("blog");
  const title = `${t("title")} ${t("titleHighlight")}`;
  const description = "Articles, news and industry perspectives from WGroup GmbH on quality management, AI, digital transformation, and automotive manufacturing.";
  return {
    title,
    description,
    openGraph: { title: `${title} | WGroup GmbH`, description },
  };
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
