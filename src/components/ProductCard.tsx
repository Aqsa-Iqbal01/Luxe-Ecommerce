'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [showDetails, setShowDetails] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
    setQuantity(1);
  };

  return (
    <>
      <div className="bg-white rounded-lg overflow-hidden group border border-slate-200 hover:border-amber-500 transition">
        <div className="relative overflow-hidden h-72 bg-slate-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded text-xs font-bold">
            NEW
          </div>
        </div>

        <div className="p-5">
          <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide mb-2">
            {product.category}
          </p>
          <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 text-sm">
            {product.name}
          </h3>

          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-bold text-slate-900">Rs. {product.price}</span>
            <div className="flex items-center gap-1">
              <span className="text-amber-500">⭐</span>
              <span className="text-xs font-semibold text-slate-700">{product.rating}</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 mb-4 line-clamp-2">
            {product.description}
          </p>

          <div className="flex gap-2">
            <Link
              href={`/products/${product.id}`}
              className="flex-1 bg-slate-100 text-slate-900 py-2 rounded text-sm font-semibold hover:bg-slate-200 transition text-center"
            >
              View
            </Link>
            <button
              onClick={handleAddToCart}
              className={`flex-1 text-white py-2 rounded text-sm font-semibold transition ${
                isAdded
                  ? 'bg-green-600'
                  : 'bg-amber-500 hover:bg-amber-600'
              }`}
            >
              {isAdded ? '✓ Added' : 'Add'}
            </button>
          </div>
        </div>
      </div>

    </>
  );
}
