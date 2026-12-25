export function validateBook(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Livre invalide');
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  const author = typeof input.author === 'string' ? input.author.trim() : '';
  const stock = input.stock;
  if (title.length < 2 || title.length > 100) throw new RangeError('Titre invalide');
  if (author.length < 2 || author.length > 100) throw new RangeError('Auteur invalide');
  if (!Number.isInteger(stock) || stock < 0 || stock > 10000) throw new RangeError('Stock invalide');
  return { title, author, stock };
}
