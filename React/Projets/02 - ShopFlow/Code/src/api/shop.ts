import type { Product, OrderInput, OrderResult } from '../types';

async function check(response: Response): Promise<Response> {
  if (response.ok) return response;
  const data: unknown = await response.json().catch(() => null);
  const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
    ? data.error : `Erreur HTTP ${response.status}`;
  throw new Error(message);
}

export async function getProducts({ signal }: { signal?: AbortSignal } = {}): Promise<Product[]> {
  const response = await check(await fetch('/api/products', { signal }));
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error('Réponse catalogue invalide');
  return data as Product[]; // Le contrat est contrôlé côté API locale ; un vrai frontend validerait aussi le JSON.
}

export async function sendOrder(input: OrderInput): Promise<OrderResult> {
  const response = await check(await fetch('/api/orders', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(input),
  }));
  return await response.json() as OrderResult;
}
