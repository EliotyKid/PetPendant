// src/hooks/use-cart.ts
import useSWR from 'swr';
import { shopifyFetch } from '@/lib/shopify'; // Aquela função que criamos antes
import { GET_CART_QUERY, ADD_TO_CART_MUTATION, CREATE_CART_MUTATION } from '@/graphql/queries';

// Função auxiliar para o SWR usar
const fetcher = async (query: string, variables: any) => {
  const { body } = await shopifyFetch({ query, variables });
  return body.data;
};

export function useCart() {
  // 1. Tenta pegar o ID do LocalStorage
  const cartId = typeof window !== 'undefined' ? localStorage.getItem('shopifyCartId') : null;

  // 2. SWR fica "ouvindo" esse ID. Se mudar, ele busca na Shopify automaticamente.
  const { data, mutate, isValidating } = useSWR(
    cartId ? [GET_CART_QUERY, { cartId }] : null,
    ([query, variables]) => fetcher(query, variables)
  );

  const cart = data?.cart;

  // 3. Função para adicionar item (Cria carrinho se não existir)
  const addItem = async (variantId: string, quantity: number, attributes: any[]) => {
    let currentCartId = cartId;

    // Se não tem carrinho, cria um na Shopify primeiro
    if (!currentCartId) {
      const { body } = await shopifyFetch({ query: CREATE_CART_MUTATION });
      currentCartId = body.data.cartCreate.cart.id;
      localStorage.setItem('shopifyCartId', currentCartId!);
    }

    // Adiciona o item na Shopify
    await shopifyFetch({
      query: ADD_TO_CART_MUTATION,
      variables: {
        cartId: currentCartId,
        lines: [{ merchandiseId: variantId, quantity, attributes }]
      }
    });

    // Avisa o SWR para puxar os dados novos da Shopify
    mutate(); 
  };

  return {
    cart,           // O objeto carrinho vindo direto da Shopify
    isLoading: isValidating,
    addItem
  };
}