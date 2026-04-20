'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { Cart } from './Cart';
import { AdminDashboard } from './AdminDashboard';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function Header() {
  const { items } = useCart();
  const { isLoggedIn, user, logout } = useAuth();
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const router = useRouter();

  return (
    <>
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <img src="/images (1).png" alt="LUXE Logo" className="w-10 sm:w-12 h-10 sm:h-12 object-contain" />
              <div className="hidden sm:block">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">LUXE</h1>
                <p className="text-xs text-amber-600 font-semibold">Premium Fashion</p>
              </div>
            </Link>

            <div className="flex-1 mx-3 sm:mx-12 hidden sm:block">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
                    }
                  }}
                  placeholder="Search products..."
                  className="w-full px-4 py-2 sm:py-3 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
                />
                <button
                  onClick={() => {
                    if (searchQuery.trim()) {
                      router.push(`/?search=${encodeURIComponent(searchQuery)}`);
                    }
                  }}
                  className="absolute right-4 top-2.5 sm:top-3 text-slate-400 hover:text-slate-600 transition"
                >
                  🔍
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-6">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="sm:hidden text-slate-600 hover:text-slate-900 transition text-xl"
              >
                ☰
              </button>

              <div className="hidden sm:flex items-center gap-4">
                {isLoggedIn ? (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/account"
                      className="text-slate-600 hover:text-amber-600 transition font-semibold text-sm"
                    >
                      {user?.firstName}
                    </Link>
                    <button
                      onClick={logout}
                      className="text-slate-600 hover:text-amber-600 transition font-semibold text-sm"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link
                      href="/auth/login"
                      className="text-slate-600 hover:text-amber-600 transition font-semibold text-sm"
                    >
                      Login
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="text-slate-600 hover:text-amber-600 transition font-semibold text-sm"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>

              <button
                onClick={() => setShowCart(!showCart)}
                className="relative flex items-center gap-2 text-gray-900 hover:text-gray-600 transition"
              >
                <span className="text-lg sm:text-xl">🛒</span>
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gray-900 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                    {items.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="sm:hidden mb-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    router.push(`/?search=${encodeURIComponent(searchQuery)}`);
                  }
                }}
                placeholder="Search..."
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white transition"
              />
              <button
                onClick={() => {
                  if (searchQuery.trim()) {
                    router.push(`/?search=${encodeURIComponent(searchQuery)}`);
                  }
                }}
                className="absolute right-3 top-2 text-gray-400 hover:text-gray-600 transition"
              >
                🔍
              </button>
            </div>
          </div>

          <nav className="flex gap-2 sm:gap-8 text-xs sm:text-sm font-semibold text-gray-600 border-t border-gray-100 pt-3 sm:pt-4 overflow-x-auto">
            {['All', 'Women', 'Men', 'Shoes', 'Accessories', 'Bags'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  const category = item === 'All' ? '' : item.toLowerCase();
                  router.push(category ? `/?category=${category}` : '/');
                }}
                className="hover:text-gray-900 transition pb-2 border-b-2 border-transparent hover:border-gray-900 whitespace-nowrap"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        {showMobileMenu && (
          <div className="sm:hidden bg-gray-50 border-t border-gray-200 p-4 space-y-3 w-full overflow-visible">
            <div className="space-y-2 mb-4 pb-4 border-b border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase">Categories</p>
              {['All', 'Women', 'Men', 'Shoes', 'Accessories', 'Bags'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const category = item === 'All' ? '' : item.toLowerCase();
                    router.push(category ? `/?category=${category}` : '/');
                    setShowMobileMenu(false);
                  }}
                  className="block w-full text-left text-gray-600 hover:text-amber-600 transition font-semibold text-sm py-2 px-2 rounded hover:bg-gray-100"
                >
                  {item}
                </button>
              ))}
            </div>

            {isLoggedIn ? (
              <>
                <Link
                  href="/account"
                  className="block text-gray-600 hover:text-gray-900 transition font-semibold text-sm py-2 px-2 rounded hover:bg-gray-100"
                >
                  {user?.firstName}'s Account
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setShowMobileMenu(false);
                  }}
                  className="w-full text-left text-gray-600 hover:text-gray-900 transition font-semibold text-sm py-2 px-2 rounded hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="block text-gray-600 hover:text-gray-900 transition font-semibold text-sm py-2 px-2 rounded hover:bg-gray-100"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  className="block text-gray-600 hover:text-gray-900 transition font-semibold text-sm py-2 px-2 rounded hover:bg-gray-100"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </header>

      {showCart && (
        <div className="fixed inset-0 bg-black/40 z-40 flex items-start justify-end">
          <div className="bg-white w-full max-w-md h-screen overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 flex justify-between items-center">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Shopping Bag</h2>
              <button
                onClick={() => setShowCart(false)}
                className="text-gray-600 hover:text-gray-900 transition text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <Cart onClose={() => setShowCart(false)} />
            </div>
          </div>
        </div>
      )}
      <div className="hidden sm:block">
        <AdminDashboard showCart={showCart} />
      </div>
    </>
  );
}
