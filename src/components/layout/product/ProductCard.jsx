import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(AppContext);

  return (
    <div className="border rounded-lg p-4 text-center">
      <img src={product.image} alt={product.name} className="mx-auto h-32" />
      <h3 className="font-bold">{product.name}</h3>
      <p>${product.price.toFixed(2)} per lb</p>
      <button onClick={() => addToCart(product)} className="bg-primary text-white px-4 py-2 mt-2">
        Add to Cart
      </button>
    </div>
  );
}