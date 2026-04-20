'use client';

import { useState } from 'react';
import { products } from '@/data/products';

interface AdminStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  lowStockItems: number;
}

interface EditingProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
}

interface AdminDashboardProps {
  showCart?: boolean;
}

export function AdminDashboard({ showCart = false }: AdminDashboardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingProduct, setEditingProduct] = useState<EditingProduct | null>(null);
  const [editedProducts, setEditedProducts] = useState<Record<string, EditingProduct>>({});

  const stats: AdminStats = {
    totalOrders: 156,
    totalRevenue: 1250000,
    totalProducts: products.length,
    lowStockItems: products.filter((p) => p.stock < 10).length,
  };

  const handleLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAuthenticated(true);
      setAdminPassword('');
    } else {
      alert('❌ Invalid password');
    }
  };

  const handleEditClick = (product: typeof products[0]) => {
    setEditingProduct({
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
  };

  const handleSaveEdit = () => {
    if (editingProduct) {
      setEditedProducts({
        ...editedProducts,
        [editingProduct.id]: editingProduct,
      });
      setEditingProduct(null);
      alert('✅ Product updated successfully!');
    }
  };

  const getProductData = (product: typeof products[0]) => {
    return editedProducts[product.id] || {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
    };
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed top-6 right-6 bg-gradient-to-r from-slate-900 to-amber-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-amber-500/50 transition font-bold transform hover:scale-105 shadow-lg ${
          showCart ? 'hidden' : 'z-40'
        }`}
      >
        🔧 Admin
      </button>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-slate-900 to-amber-600 bg-clip-text text-transparent">Admin Login</h2>
          <p className="text-slate-600 text-sm mb-6">Enter password to access dashboard</p>
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Enter admin password"
            className="w-full border-2 border-slate-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
          />
          <div className="flex gap-3">
            <button
              onClick={() => {
                setIsOpen(false);
                setAdminPassword('');
              }}
              className="flex-1 bg-slate-200 text-slate-800 py-3 rounded-lg hover:bg-slate-300 transition font-bold transform hover:scale-105"
            >
              Cancel
            </button>
            <button
              onClick={handleLogin}
              className="flex-1 bg-gradient-to-r from-slate-900 to-amber-600 text-white py-3 rounded-lg hover:shadow-lg hover:shadow-amber-500/50 transition font-bold transform hover:scale-105"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="bg-gradient-to-r from-slate-900 to-amber-600 text-white p-6 flex justify-between items-center sticky top-0 z-10">
          <div>
            <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            <p className="text-amber-100 text-sm">Manage your store</p>
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
              setIsAuthenticated(false);
            }}
            className="text-white hover:bg-slate-800 p-2 rounded-lg transition transform hover:scale-110"
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-200 hover:shadow-lg transition">
              <p className="text-gray-600 text-sm font-semibold">Total Orders</p>
              <p className="text-4xl font-black text-blue-600 mt-2">{stats.totalOrders}</p>
              <p className="text-xs text-blue-500 mt-2">📈 +12% this month</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border-2 border-green-200 hover:shadow-lg transition">
              <p className="text-gray-600 text-sm font-semibold">Total Revenue</p>
              <p className="text-4xl font-black text-green-600 mt-2">Rs. {(stats.totalRevenue / 100000).toFixed(1)}L</p>
              <p className="text-xs text-green-500 mt-2">💰 +8% growth</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border-2 border-purple-200 hover:shadow-lg transition">
              <p className="text-gray-600 text-sm font-semibold">Total Products</p>
              <p className="text-4xl font-black text-purple-600 mt-2">{stats.totalProducts}</p>
              <p className="text-xs text-purple-500 mt-2">📦 Active items</p>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl border-2 border-red-200 hover:shadow-lg transition">
              <p className="text-gray-600 text-sm font-semibold">Low Stock Items</p>
              <p className="text-4xl font-black text-red-600 mt-2">{stats.lowStockItems}</p>
              <p className="text-xs text-red-500 mt-2">⚠️ Need restock</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6 text-gray-800">Product Inventory</h3>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gradient-to-r from-gray-100 to-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="text-left p-4 font-bold text-gray-700">Product Name</th>
                  <th className="text-left p-4 font-bold text-gray-700">Category</th>
                  <th className="text-left p-4 font-bold text-gray-700">Price</th>
                  <th className="text-left p-4 font-bold text-gray-700">Stock</th>
                  <th className="text-left p-4 font-bold text-gray-700">Rating</th>
                  <th className="text-left p-4 font-bold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 8).map((product, idx) => {
                  const displayData = getProductData(product);
                  return (
                    <tr key={product.id} className={`border-b transition hover:bg-slate-50 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                      <td className="p-4 font-semibold text-slate-800">{displayData.name}</td>
                      <td className="p-4 capitalize">
                        <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-slate-700">Rs. {displayData.price}</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            displayData.stock < 10
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {displayData.stock}
                        </span>
                      </td>
                      <td className="p-4 font-bold">⭐ {product.rating}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleEditClick(product)}
                          className="text-amber-600 hover:text-amber-800 font-bold text-sm hover:underline transition"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {editingProduct && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-slate-900">Edit Product</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Product Name</label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full border-2 border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Price (Rs.)</label>
                  <input
                    type="number"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: parseInt(e.target.value) })}
                    className="w-full border-2 border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Stock</label>
                  <input
                    type="number"
                    value={editingProduct.stock}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) })}
                    className="w-full border-2 border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 bg-slate-200 text-slate-800 py-2 rounded-lg hover:bg-slate-300 transition font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition font-bold"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
