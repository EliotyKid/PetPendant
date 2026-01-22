'use client';
import { useCart } from '@/hooks/use-cart';

export default function CartDrawer() {
  const { cart, isLoading } = useCart();

  if (isLoading && !cart) return <div>Carregando carrinho...</div>;
  if (!cart || cart.lines.edges.length === 0) return <div>Seu carrinho está vazio.</div>;

  return (
    <div className="bg-white p-4 border rounded shadow-lg w-80 text-black">
      <h2 className="text-xl font-bold mb-4">Seu Carrinho</h2>
      
      <div className="space-y-4 max-h-60 overflow-auto">
        {cart.lines.edges.map(({ node }: any) => (
          <div key={node.id} className="flex gap-4 border-b pb-2">
            <img 
              src={node.merchandise.image?.url} 
              alt={node.merchandise.product.title} 
              className="w-12 h-12 object-cover rounded"
            />
            <div>
              <p className="font-bold text-sm">{node.merchandise.product.title}</p>
              
              {/* Mostra as personalizações (Ouro, Nome, etc) */}
              {node.attributes.map((attr: any) => (
                <p key={attr.key} className="text-xs text-gray-500">
                  {attr.key}: {attr.value}
                </p>
              ))}

              <p className="text-sm">Qtd: {node.quantity}</p>
            </div>
            <div className="ml-auto">
               R$ {node.merchandise.price.amount}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t">
        <div className="flex justify-between font-bold mb-4">
          <span>Total</span>
          <span>R$ {cart.cost.totalAmount.amount}</span>
        </div>
        
        {/* O Link Mágico que leva para o pagamento na Shopify */}
        <a 
          href={cart.checkoutUrl} 
          className="block w-full bg-black text-white text-center py-2 rounded hover:bg-gray-800"
        >
          Finalizar Compra
        </a>
      </div>
    </div>
  );
}