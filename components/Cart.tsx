'use client';

import { useState } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import { Product, CartItem } from '../types';
import { formatPrice } from '../utils/helpers';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onClearCart: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartProps) {
  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeInScale" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white/95 backdrop-blur-lg shadow-2xl animate-slideInRight border-l border-purple-100">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-100 bg-gradient-to-r from-purple-50 to-pink-50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Shopping Cart ({itemCount})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-white/50 rounded-full transition-all duration-300 hover:scale-110"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-16 animate-fadeInUp">
                <div className="relative mb-6">
                  <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto animate-float" />
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-600 mb-3">Your cart is empty</h3>
                <p className="text-gray-500 leading-relaxed">Add some amazing products to get started on your shopping journey!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div 
                    key={item.product.id} 
                    className="flex items-center space-x-4 bg-gradient-to-r from-white to-purple-50 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-purple-100 animate-fadeInScale"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="relative">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="w-16 h-16 object-cover rounded-lg shadow-md"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-sm line-clamp-2 text-gray-800">{item.product.title}</h4>
                      <p className="text-purple-600 font-bold text-lg">{formatPrice(item.product.price)}</p>
                    </div>
                    <div className="flex items-center space-x-2 bg-white rounded-lg p-1 shadow-sm">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, Math.max(0, item.quantity - 1))}
                        className="p-2 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                      >
                        <Minus className="w-4 h-4 text-purple-600" />
                      </button>
                      <span className="w-8 text-center font-bold text-purple-600">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-2 hover:bg-purple-100 rounded-lg transition-colors duration-200"
                      >
                        <Plus className="w-4 h-4 text-purple-600" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-purple-100 p-6 space-y-4 bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  Total: {formatPrice(total)}
                </span>
                <button
                  onClick={onClearCart}
                  className="text-red-500 hover:text-red-700 text-sm font-medium hover:scale-105 transition-all duration-200"
                >
                  Clear Cart
                </button>
              </div>
              <button className="w-full bg-gradient-primary text-white py-4 rounded-xl hover:shadow-lg transition-all duration-300 font-bold text-lg hover:scale-105 transform">
                🚀 Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}