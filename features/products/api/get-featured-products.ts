import { products } from "../data/products.data";

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}