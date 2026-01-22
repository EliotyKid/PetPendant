'use server'

import { shopifyFetch } from "@/lib/shopify";
import { CUSTOMER_LOGIN_MUTATION } from "@/graphql/queries";
import { cookies } from "next/headers";

export async function loginUserAction(formData: FormData) {
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();

  if (!email || !password) return { error: "Preencha todos os campos" };

  const { body } = await shopifyFetch({
    query: CUSTOMER_LOGIN_MUTATION,
    variables: { input: { email, password } }
  });

  const data = body.data.customerAccessTokenCreate;

  if (data.customerUserErrors?.length > 0) {
    return { error: data.customerUserErrors[0].message };
  }

  const token = data.customerAccessToken.accessToken;

  // Salvar token em Cookie seguro (HTTP Only)
  const cookieStore = await cookies();
  cookieStore.set('shopify_customer_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 30, // 30 dias
    path: '/',
  });

  return { success: true };
}