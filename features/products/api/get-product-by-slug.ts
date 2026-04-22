import { getProducts } from "./get-products";

export function getProductBySlug(slug: string) {
  const products = getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}