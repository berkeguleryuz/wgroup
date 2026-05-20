import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { ProductKey } from "./products";

export async function getSolutionMetadata(
  key: ProductKey
): Promise<Metadata> {
  const t = await getTranslations("wproducts");
  return {
    title: t(`items.${key}.title`),
    description: t(`items.${key}.tagline`),
  };
}
