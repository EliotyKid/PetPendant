'use server'

import { shopifyFetch } from "@/lib/shopify";
import { CUSTOMER_CREATE_MUTATION, CUSTOMER_LOGIN_MUTATION } from "@/graphql/queries";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type RegisterState = {
  errors?: {
    email?: string[];
    password?: string[];
    form?: string[];
  };
} | undefined;

export async function registerAction(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
  const firstName = formData.get('firstName')?.toString();
  const lastName = formData.get('lastName')?.toString();
  const email = formData.get('email')?.toString();
  const password = formData.get('password')?.toString();

  // 1. Validação Básica
  if (!email || !password || !firstName) {
    return { errors: { form: ["Preencha todos os campos obrigatórios."] } };
  }

  // 2. Tenta CRIAR a conta na Shopify
  const { body: createBody } = await shopifyFetch({
    query: CUSTOMER_CREATE_MUTATION,
    variables: {
      input: { firstName, lastName, email, password }
    }
  });

  const createData = createBody.data?.customerCreate;

  // Verifica erros de criação (ex: E-mail já existe, senha muito curta)
  if (createData?.customerUserErrors?.length > 0) {
    // Retorna o erro exato que a Shopify mandou
    return { 
      errors: { 
        form: [createData.customerUserErrors[0].message] 
      } 
    };
  }

  // 3. Se criou com sucesso, faz o LOGIN automático
  // Reutilizamos a lógica de pegar o token
  const { body: loginBody } = await shopifyFetch({
    query: CUSTOMER_LOGIN_MUTATION,
    variables: {
      input: { email, password }
    }
  });

  const loginData = loginBody.data?.customerAccessTokenCreate;
  const accessToken = loginData?.customerAccessToken?.accessToken;
  const expiresAt = loginData?.customerAccessToken?.expiresAt;

  if (accessToken) {
    const cookieStore = await cookies();
    cookieStore.set('shopify_customer_token', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      expires: new Date(expiresAt),
      path: '/',
      sameSite: 'lax'
    });
  }

  // 4. Redireciona para a Home
  redirect('/');
}