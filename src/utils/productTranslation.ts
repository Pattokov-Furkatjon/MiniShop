import en from "../locales/en.json";
import uz from "../locales/uz.json";
import ru from "../locales/ru.json";
import { Mahsulot } from "../types";

type Language = "en" | "uz" | "ru";

const translations = { en, uz, ru };

export function getTranslatedProductName(
  productId: number,
  language: Language
): string {
  const products = (translations[language] as any).products;
  return products[productId]?.nomi || "";
}

export function getTranslatedProductDesc(
  productId: number,
  language: Language
): string {
  const products = (translations[language] as any).products;
  return products[productId]?.tavsif || "";
}

export function getTranslatedCategory(
  category: string,
  language: Language
): string {
  const categories = (translations[language] as any).categories;
  return categories[category] || category;
}

export function getTranslatedProduct(
  product: Mahsulot,
  language: Language
): Mahsulot {
  return {
    ...product,
    nomi: getTranslatedProductName(product.id, language),
    tavsif: product.tavsif
      ? getTranslatedProductDesc(product.id, language)
      : undefined,
    kategoriya: getTranslatedCategory(product.kategoriya, language),
  };
}
