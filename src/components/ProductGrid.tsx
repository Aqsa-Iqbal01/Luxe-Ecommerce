'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { products as allProducts } from '@/data/products';
import { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { useRouter, useSearchParams } from 'next/navigation';

type Category = 'all' | 'women' | 'men' | 'shoes' | 'accessories' | 'bags';
type SortOption = 'newest' | 'price-low' | 'price-high' | 'rating';

interface ProductGridProps {
  products?: Product[];
}

export function ProductGrid({ products = allProducts }: ProductGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') as Category | null;
  const searchParam = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory('all');
    }
  }, [categoryParam]);

  useEffect(() => {
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParam]);

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'shoes', label: 'Shoes' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'bags', label: 'Bags' },
  ];

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, priceRange, sortBy]);

  const maxPrice = Math.max(...products.map((p) => p.price));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-8 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Collections</h2>
        <p className="text-gray-600 text-sm mb-6 sm:mb-8">Curated selection of premium items</p>

        <div className="flex gap-2 sm:gap-4 border-b border-gray-200 pb-4 overflow-x-auto scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                if (cat.id === 'all') {
                  router.push('/');
                } else {
                  router.push(`/?category=${cat.id}`);
                }
              }}
              className={`text-xs sm:text-sm font-semibold pb-2 border-b-2 transition whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'text-gray-900 border-gray-900'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
        <div className="lg:col-span-1">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden w-full mb-4 px-4 py-2 bg-gray-100 text-gray-900 rounded font-semibold hover:bg-gray-200 transition text-sm"
          >
            {showFilters ? '✕ Hide Filters' : '⚙️ Show Filters'}
          </button>

          <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'} bg-gray-50 lg:bg-transparent p-4 lg:p-0 rounded lg:rounded-none`}>
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Search</label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Price Range</label>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>Rs. {priceRange[0]}</span>
                  <span>Rs. {priceRange[1]}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-900 mb-3">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 transition"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setPriceRange([0, maxPrice]);
                setSortBy('newest');
              }}
              className="w-full px-4 py-2 bg-gray-100 text-gray-900 rounded font-semibold hover:bg-gray-200 transition text-sm"
            >
              Reset Filters
            </button>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="mb-4 text-xs sm:text-sm text-gray-600">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 sm:py-16">
              <p className="text-gray-500 text-sm">No products found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
