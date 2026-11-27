import type { DemoProduct } from "@/data/demo-products";

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

export function filterDemoProducts(
  products: DemoProduct[],
  query: string,
  activeCategory: string,
): DemoProduct[] {
  const tokens = normalizeSearchText(query).split(/\s+/).filter(Boolean);

  return products.filter((product) => {
    const matchesCategory = activeCategory === "Todas" || product.category === activeCategory;
    if (!matchesCategory) return false;

    const searchableText = normalizeSearchText(
      [product.name, product.category, ...product.relatedTerms].join(" "),
    );
    return tokens.every((token) => searchableText.includes(token));
  });
}
