import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { getTranslations } from "next-intl/server";
import Hero from "@/components/wgroup/Hero";

const FrameAnimation = dynamic(
  () => import("@/components/wgroup/FrameAnimation")
);
const About = dynamic(() => import("@/components/wgroup/About"));
const Brands = dynamic(() => import("@/components/wgroup/Brands"));
const CTA = dynamic(() => import("@/components/wgroup/CTA"));

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("hero");
  const title = `WGroup GmbH — ${t("title")}`;
  const description = t("subtitle");
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description },
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FrameAnimation />
      <About />
      <Brands />
      <CTA />
    </>
  );
}
