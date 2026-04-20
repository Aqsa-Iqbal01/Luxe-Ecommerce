'use client';

import { Header } from '@/components/Header';
import { ProductGrid } from '@/components/ProductGrid';
import { Footer } from '@/components/Footer';
import { Chatbot } from '@/components/Chatbot';
import { AdminDashboard } from '@/components/AdminDashboard';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { Suspense } from 'react';

export default function Home() {
  const { addToCart } = useCart();
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-600 rounded-full mix-blend-multiply filter blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="animate-slide-in-left">
                <p className="text-xs sm:text-sm font-semibold text-amber-400 uppercase tracking-widest mb-4">
                  ✨ Luxury Collection 2026
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
                  Elevate Your Style
                </h1>
                <p className="text-base sm:text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
                  Discover our curated collection of premium fashion, exclusive designs, and timeless elegance. Shop the finest brands for the modern lifestyle.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => window.scrollTo({ top: document.getElementById('products')?.offsetTop || 0, behavior: 'smooth' })}
                    className="px-8 py-3 bg-amber-500 text-white rounded-lg font-bold hover:bg-amber-600 transition transform hover:scale-105 shadow-lg">
                    Shop Now
                  </button>
                  <button
                    onClick={() => router.push('/?category=all')}
                    className="px-8 py-3 border-2 border-amber-500 text-amber-400 rounded-lg font-bold hover:bg-amber-500 hover:text-white transition transform hover:scale-105">
                    Explore Collection
                  </button>
                </div>

                <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-slate-700">
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-amber-400">500+</p>
                    <p className="text-sm text-slate-400">Premium Items</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-amber-400">100%</p>
                    <p className="text-sm text-slate-400">Authentic</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-amber-400">24/7</p>
                    <p className="text-sm text-slate-400">Support</p>
                  </div>
                </div>
              </div>

              <div className="animate-slide-in-right hidden lg:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-rose-600 rounded-2xl transform rotate-3 opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 flex items-center justify-center h-96 shadow-2xl overflow-hidden border border-amber-500/20">
                    <img
                      src="/depositphotos_644175124-stock-photo-happy-valentine-happy-elegant-woman.jpg"
                      alt="Premium Fashion Model"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition transform hover:scale-105 border-l-4 border-amber-500">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="font-bold text-slate-900 mb-2">Free Shipping</h3>
                <p className="text-sm text-slate-600">On orders over Rs. 5000</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition transform hover:scale-105 border-l-4 border-rose-500">
                <div className="text-4xl mb-4">↩️</div>
                <h3 className="font-bold text-slate-900 mb-2">Easy Returns</h3>
                <p className="text-sm text-slate-600">30-day return policy</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition transform hover:scale-105 border-l-4 border-amber-500">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="font-bold text-slate-900 mb-2">Secure Payment</h3>
                <p className="text-sm text-slate-600">100% secure transactions</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition transform hover:scale-105 border-l-4 border-rose-500">
                <div className="text-4xl mb-4">⭐</div>
                <h3 className="font-bold text-slate-900 mb-2">Premium Quality</h3>
                <p className="text-sm text-slate-600">Authentic products only</p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products">
          <Suspense fallback={<div className="text-center py-12">Loading products...</div>}>
            <ProductGrid />
          </Suspense>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Join Our Exclusive Community
            </h2>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto text-base sm:text-lg">
              Get exclusive deals, early access to new collections, and style tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button className="px-8 py-3 bg-amber-500 text-white rounded-lg font-bold hover:bg-amber-600 transition">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Chatbot products={products} onAddToCart={addToCart} />
    </div>
  );
}
