import { useProducts } from '../hooks/useProducts';

export default async function render() {
  const { loadAll } = useProducts();
  const productos = await loadAll();
  return `
    <h1>Bienvenido a la tienda</h1>
    <ul>
      ${productos.map(p => `<li>${p.name} - $${p.price}</li>`).join('')}
    </ul>
    <a href="/shop">Ir a la tienda</a>
  `;
}
