import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';

export default function CartSidebar({ isOpen, onClose }) {
  const { cart, removeFromCart } = useContext(AppContext);

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg p-4">
      <button onClick={onClose} className="float-right">Close</button>
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>{item.name} x {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))
      )}
      <Link to="/cart" className="block bg-primary text-white p-2 mt-4">View Cart</Link>
    </div>
  );
}