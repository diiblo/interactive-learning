import type { Product } from '../types';
import { useCart } from '../state/cart';
import { money } from '../utils/money';

export function ProductCard({ product }: { product: Product }) {
  const { cart, add } = useCart();
  const count = cart[product.id] ?? 0;
  return <article className="product-card">
    <span className="category">{product.category}</span>
    <h3>{product.name}</h3>
    <p>{product.description}</p>
    <strong>{money(product.priceCents)}</strong>
    <p>{product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock'}</p>
    <button type="button" disabled={product.stock <= count}
      onClick={() => add(product.id)} aria-label={`Ajouter ${product.name} au panier`}>
      {product.stock <= count ? 'Stock atteint' : 'Ajouter au panier'}
    </button>
  </article>;
}
