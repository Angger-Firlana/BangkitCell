import React, { useState } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';

const POSPage = () => {
  const [cart, setCart] = useState([
    { id: 1, name: 'LCD iPhone 11 (Original)', price: 450000, qty: 1 },
    { id: 2, name: 'Tempered Glass Universal', price: 25000, qty: 2 },
  ]);

  const products = [
    { id: 1, name: 'LCD iPhone 11 (Original)', price: 450000, stock: 5 },
    { id: 2, name: 'Tempered Glass Universal', price: 25000, stock: 50 },
    { id: 3, name: 'Kabel Data Type-C Baseus', price: 35000, stock: 12 },
    { id: 4, name: 'Charger Samsung 25W', price: 150000, stock: 8 },
    { id: 5, name: 'Case Silicon iPhone 13', price: 50000, stock: 15 },
    { id: 6, name: 'Baterai Xiaomi BN45', price: 85000, stock: 4 },
  ];

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      {/* Left Column: Product List */}
      <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder="Cari produk..." 
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition-colors bg-gray-50 hover:bg-white flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-gray-800 line-clamp-2">{product.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Stok: {product.stock}</p>
              </div>
              <p className="text-blue-600 font-bold mt-3">Rp {product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Cart */}
      <div className="w-96 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 rounded-t-xl">
          <h2 className="font-bold text-gray-800 flex items-center">
            <ShoppingCart className="h-5 w-5 mr-2 text-blue-600" />
            Keranjang
          </h2>
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">{cart.length} Item</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between items-start pb-4 border-b border-gray-100 last:border-0">
              <div className="flex-1">
                <h4 className="font-medium text-gray-800 text-sm line-clamp-1">{item.name}</h4>
                <p className="text-blue-600 font-bold text-sm mt-1">Rp {item.price.toLocaleString()}</p>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <button className="p-1 bg-gray-100 rounded hover:bg-gray-200">
                  <Minus className="h-4 w-4 text-gray-600" />
                </button>
                <span className="font-semibold text-gray-800 w-6 text-center">{item.qty}</span>
                <button className="p-1 bg-blue-100 rounded hover:bg-blue-200">
                  <Plus className="h-4 w-4 text-blue-600" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-medium">Total</span>
            <span className="text-2xl font-bold text-blue-900">Rp {total.toLocaleString()}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
            Bayar Sekarang
          </button>
        </div>
      </div>
    </div>
  );
};

export default POSPage;
