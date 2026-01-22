'use server'

import { shopifyFetch } from "@/lib/shopify";
import { CUSTOMER_LOGIN_MUTATION } from "@/graphql/queries";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Definindo o tipo da resposta para o useActionState
export type LoginState = {
  errors?: {
    email?: string[];
    password?: string[];
    form?: string[];
  };
  message?: string;
} | undefined;

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();

  // 1. Validação simples
  if (!email || !password) {
    return {
      errors: {
        form: ["Por favor, preencha todos os campos."]
      }
    };
  }

  // 2. Chamada à API da Shopify
  try {
    const { body } = await shopifyFetch({
      query: CUSTOMER_LOGIN_MUTATION,
      variables: {
        input: { email, password }
      }
    });

    const data = body.data?.customerAccessTokenCreate;

    // 3. Tratamento de Erros da Shopify (ex: senha errada)
    if (data?.customerUserErrors?.length > 0) {
      return {
        errors: {
          form: [data.customerUserErrors[0].message] // Ex: "Unidentified customer"
        }
      };
    }

    const accessToken = data?.customerAccessToken?.accessToken;
    const expiresAt = data?.customerAccessToken?.expiresAt;

    if (!accessToken) {
      return { errors: { form: ["Erro inesperado ao comunicar com a loja."] } };
    }

    // 4. Salvar Cookie Seguro (HTTP Only)
    // Isso impede que scripts maliciosos (XSS) roubem o token do usuário
    const cookieStore = await cookies();
    cookieStore.set('shopify_customer_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      expires: new Date(expiresAt),
      path: '/',
      sameSite: 'lax'
    });

  } catch (error) {
    console.error("Login Action Error:", error);
    return {
      errors: {
        form: ["Ocorreu um erro de conexão. Tente novamente."]
      }
    };
  }

  // 5. Redirecionar após sucesso (fora do try/catch)
  redirect('/');
}