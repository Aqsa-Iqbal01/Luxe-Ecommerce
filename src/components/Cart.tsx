'use client';

import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

interface CartProps {
  onClose?: () => void;
}

export function Cart({ onClose }: CartProps) {
  const { items, removeFromCart, updateQuantity, total } = useCart();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-4xl mb-4">🛒</p>
        <p className="text-slate-900 font-semibold">Your bag is empty</p>
        <p className="text-slate-600 text-sm mt-2">Add items to get started</p>
        {onClose && (
          <button
            onClick={onClose}
            className="mt-6 px-6 py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition"
          >
            Continue Shopping
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.product.id} className="flex gap-4 pb-4 border-b border-slate-200">
          <img
            src={item.product.image}
            alt={item.product.name}
            className="w-20 h-20 object-cover rounded"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 text-sm">{item.product.name}</h3>
            <p className="text-slate-600 text-sm">Rs. {item.product.price}</p>
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="px-2 py-1 bg-slate-100 rounded hover:bg-slate-200 transition text-sm"
              >
                −
              </button>
              <span className="px-3 text-sm font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="px-2 py-1 bg-slate-100 rounded hover:bg-slate-200 transition text-sm"
              >
                +
              </button>
            </div>
          </div>
          <div className="text-right">
            <p className="font-semibold text-slate-900 text-sm">Rs. {item.product.price * item.quantity}</p>
            <button
              onClick={() => removeFromCart(item.product.id)}
              className="text-red-600 hover:text-red-700 text-xs mt-2 font-semibold transition"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="pt-4 border-t border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-slate-900">Total:</span>
          <span className="text-xl font-bold text-slate-900">Rs. {total}</span>
        </div>
        <button
          onClick={() => router.push('/checkout')}
          className="w-full bg-amber-500 text-white py-3 rounded font-semibold hover:bg-amber-600 transition"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
