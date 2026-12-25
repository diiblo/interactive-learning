import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { sendOrder } from '../api/shop';
import { useCart } from '../state/cart';
import { money } from '../utils/money';

const schema = z.object({
  name: z.string().trim().min(2, 'Deux caractères minimum'),
  email: z.email('Adresse email invalide'),
  address: z.string().trim().min(8, 'Adresse trop courte'),
  confirmation: z.boolean().refine(Boolean, 'Coche cette case avant d’envoyer'),
});
type Fields = z.infer<typeof schema>;

export function CheckoutForm({ onSuccess }: { onSuccess: (message: string) => void }) {
  const { cart, clear } = useCart();
  const client = useQueryClient();
  const mutation = useMutation({ mutationFn: sendOrder });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Fields>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', address: '', confirmation: false },
  });
  const items = Object.entries(cart).map(([id, count]) => ({ productId: Number(id), quantity: count }));

  async function submit(values: Fields) {
    try {
      const result = await mutation.mutateAsync({
        customer: { name: values.name, email: values.email, address: values.address }, items, confirmed: values.confirmation,
      });
      await client.invalidateQueries({ queryKey: ['products'] });
      clear();
      reset();
      onSuccess(`Commande simulée ${result.id} acceptée — total ${money(result.totalCents)}.`);
    } catch {
      // La mutation gère l'erreur ; surtout ne pas vider le panier.
    }
  }

  if (items.length === 0) return <div className="panel">
    <h2>Finaliser une commande simulée</h2>
    <p>Ajoute d’abord un produit au panier.</p>
  </div>;

  return <section className="panel" aria-label="Commande fictive">
    <h2>Finaliser une commande simulée</h2>
    <p>Exercice uniquement : n'utilise pas de vraies coordonnées. Aucun paiement n'est effectué.</p>
    <form onSubmit={handleSubmit(submit)} noValidate>
      <div className="field">
        <label htmlFor="order-name">Nom fictif</label>
        <input id="order-name" autoComplete="off" aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'error-name' : undefined} {...register('name')} />
        {errors.name && <p id="error-name" className="error" role="alert">{errors.name.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="order-email">Email fictif</label>
        <input id="order-email" type="email" autoComplete="off" aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'error-email' : undefined} {...register('email')} />
        {errors.email && <p id="error-email" className="error" role="alert">{errors.email.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="order-address">Adresse fictive</label>
        <textarea id="order-address" autoComplete="off" aria-invalid={!!errors.address}
          aria-describedby={errors.address ? 'error-address' : undefined} {...register('address')} />
        {errors.address && <p id="error-address" className="error" role="alert">{errors.address.message}</p>}
      </div>
      <div className="field">
        <label className="checkbox"><input type="checkbox" aria-invalid={!!errors.confirmation}
          aria-describedby={errors.confirmation ? 'error-confirmation' : undefined}
          {...register('confirmation')} /> Je confirme qu’il s’agit d’une simulation sans paiement.</label>
        {errors.confirmation && <p id="error-confirmation" className="error" role="alert">{errors.confirmation.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting || mutation.isPending}>
        {isSubmitting || mutation.isPending ? 'Envoi…' : 'Envoyer la commande simulée'}
      </button>
      {mutation.isError && <p className="error" role="alert">{mutation.error.message} Le panier est conservé.</p>}
    </form>
  </section>;
}
