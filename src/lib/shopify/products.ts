// src/lib/shopify/products.ts
import { shopifyFetch } from "@/lib/shopify";
import { GET_PRODUCTS_QUERY } from "@/graphql/queries";

export async function getProducts() {
  const { body } = await shopifyFetch({ query: GET_PRODUCTS_QUERY });
  return body.data.products.edges.map((edge: any) => edge.node);
}

// Futuramente, você pode adicionar getProductByHandle aqui