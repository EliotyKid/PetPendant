// src/lib/shopify.ts

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

export async function shopifyFetch({ query, variables }: { query: string; variables?: any }) {
  // 1. Validação de Segurança das Variáveis
  if (!domain) {
    throw new Error("❌ ERRO FATAL: A variável 'SHOPIFY_STORE_DOMAIN' não foi encontrada no .env.local");
  }
  if (!storefrontAccessToken) {
    throw new Error("❌ ERRO FATAL: A variável 'SHOPIFY_STOREFRONT_ACCESS_TOKEN' não foi encontrada no .env.local");
  }

  // 2. Limpeza da URL (Remove https:// e barras extras caso você tenha colocado sem querer)
  const cleanDomain = domain.replace('https://', '').replace(/\/$/, '');
  const endpoint = `https://${cleanDomain}/api/2024-01/graphql.json`;

  console.log(`🔌 Tentando conectar em: ${endpoint}`);

  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
      cache: 'no-store', // Importante para não cachear erros
    });

    // 3. Verifica se a resposta HTTP foi OK (200-299)
    if (!result.ok) {
      const text = await result.text(); // Pega o erro em texto se não for JSON
      console.error("❌ Erro na resposta da Shopify:", result.status, text);
      throw new Error(`Erro HTTP ${result.status}: ${text}`);
    }

    const body = await result.json();

    // 4. Verifica erros de GraphQL (Query mal formada)
    if (body.errors) {
      console.error("❌ Erros de GraphQL:", body.errors);
      throw body.errors[0];
    }

    return {
      status: result.status,
      body,
    };
  } catch (error) {
    console.error('❌ Falha na conexão fetch:', error);
    throw {
      error: error,
      query,
    };
  }
}