import { cookies } from "next/headers";
import { shopifyFetch } from "@/lib/shopify";

// Query para pegar dados do cliente usando o token
const GET_CUSTOMER_QUERY = `
  query getCustomer($token: String!) {
    customer(customerAccessToken: $token) {
      firstName
      email
    }
  }
`;

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get('shopify_customer_token')?.value;

  if (!token) return null;

  try {
    const { body } = await shopifyFetch({
      query: GET_CUSTOMER_QUERY,
      variables: { token }
    });

    if (body.data?.customer) {
      return body.data.customer;
    }
    
    return null;
  } catch (error) {
    return null;
  }
}