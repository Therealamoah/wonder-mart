import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Checkout() {
  const { cart } = useContext(AppContext);
  const [step, setStep] = useState(1);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="py-8 max-w-7xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <div className="flex mb-8">
        <div className={`flex-1 text-center ${step >= 1 ? 'text-primary' : ''}`}>Contact</div>
        <div className={`flex-1 text-center ${step >= 2 ? 'text-primary' : ''}`}>Shipping</div>
        <div className={`flex-1 text-center ${step >= 3 ? 'text-primary' : ''}`}>Payment</div>
      </div>
      {step === 1 && (
        <div>
          <h2>Contact Information</h2>
          {/* Form fields: email, phone */}
          <button onClick={() => setStep(2)} className="bg-primary text-white p-2 mt-4">Next</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h2>Shipping Address</h2>
          {/* Form fields: name, address, city */}
          <button onClick={() => setStep(3)} className="bg-primary text-white p-2 mt-4">Next</button>
        </div>
      )}
      {step === 3 && (
        <div>
          <h2>Payment Method</h2>
          {/* Options: Card, Mobile Money, Apple Pay */}
          <div className="mt-8 border p-4">
            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Shipping: Free</p>
            <p>Tax (8%): ${tax.toFixed(2)}</p>
            <p>Total: ${total.toFixed(2)}</p>
          </div>
          <button className="bg-primary text-white p-2 mt-4">Place Order</button>
        </div>
      )}
      <Link to="/cart">Back to Cart</Link>
    </div>
  );
}