import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "@/components/icons";
import PageLayout from "@/components/layout/PageLayout";
import AnimateOnScroll from "@/components/layout/AnimateOnScroll";
import { blogArticles } from "@/lib/blog";

const categoryImages: Record<string, string> = {
  knowledge: "/w-new/wn3.webp",
  digitalization: "/w-new/wn2.webp",
  qualityManagement: "/w-new/wn1.webp",
};

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return {};
  const t = await getTranslations("blog");
  const key = article.translationKey;
  return {
    title: t(`articles.${key}.title`),
    description: t(`articles.${key}.p1`),
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const t = await getTranslations("blog");
  const key = article.translationKey;

  const paragraphs: { heading?: string; text: string }[] = [];
  paragraphs.push({ text: t(`articles.${key}.p1`) });

  for (let i = 2; i <= 8; i++) {
    const pKey = `articles.${key}.p${i}`;
    const hKey = `articles.${key}.p${i}h`;
    if (!t.has(pKey)) break;
    const text = t(pKey);
    const heading = t.has(hKey) ? t(hKey) : undefined;
    paragraphs.push({ heading, text });
  }

  return (
    <PageLayout title={t(`articles.${key}.title`)}>
      <AnimateOnScroll selector=".blog-block">
        <div className="page-content-block mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>

        {categoryImages[article.category] && (
          <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl">
            <Image
              src={categoryImages[article.category]}
              alt={t(`articles.${key}.title`)}
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        )}

        <div className="page-content-block mb-8">
          <span className="inline-block rounded-full bg-secondary px-4 py-1.5 text-sm font-medium text-primary">
            {t(`articles.${key}.category`)}
          </span>
        </div>

        <div className="space-y-8">
          {paragraphs.map((p, idx) => (
            <div key={idx} className="blog-block">
              {p.heading && (
                <h2 className="mb-3 text-2xl font-bold text-foreground">
                  {p.heading}
                </h2>
              )}
              <p className="text-lg leading-relaxed text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
        </div>
      </AnimateOnScroll>
    </PageLayout>
  );
}
