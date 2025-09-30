'use client';

import { useState } from 'react';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product, ViewMode } from '../types';
import { formatPrice } from '../utils/helpers';

interface ProductCardProps {
  product: Product;
  viewMode: ViewMode;
  isInCart: boolean;
  isFavorite: boolean;
  onAddToCart: (productId: number) => void;
  onToggleFavorite: (productId: number) => void;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({
  product,
  viewMode,
  isInCart,
  isFavorite,
  onAddToCart,
  onToggleFavorite,
  onQuickView
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 flex border border-purple-100 card-hover group">
        <div className="relative w-52 h-52 flex-shrink-0 overflow-hidden rounded-l-2xl">
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-pink-200 animate-pulse shimmer rounded-l-2xl" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <button
            onClick={() => onToggleFavorite(product.id)}
            className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
              isFavorite 
                ? 'bg-pink-500 text-white shadow-lg scale-110' 
                : 'bg-white/80 text-gray-600 hover:bg-pink-500 hover:text-white'
            } hover:scale-125 hover:shadow-xl`}
          >
            <Heart className="w-4 h-4" />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="absolute bottom-4 right-4 p-3 rounded-full bg-white/80 text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 backdrop-blur-sm hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="p-8 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-300">{product.title}</h3>
            <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">{product.description}</p>
            <div className="flex items-center mb-6">
              <div className="flex items-center space-x-1">
                {renderStars(product.rating.rate)}
              </div>
              <span className="text-sm text-gray-500 ml-3 font-medium">
                {product.rating.rate} ({product.rating.count} reviews)
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {formatPrice(product.price)}
            </span>
            <button
              onClick={() => onAddToCart(product.id)}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105 ${
                isInCart
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                  : 'bg-gradient-primary text-white hover:shadow-purple-300'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{isInCart ? 'In Cart ✓' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group border border-purple-100 card-hover overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className={`w-full h-64 object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-purple-200 to-pink-200 animate-pulse shimmer" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-4 right-4 flex flex-col space-y-3">
          <button
            onClick={() => onToggleFavorite(product.id)}
            className={`p-3 rounded-full transition-all duration-300 backdrop-blur-sm ${
              isFavorite 
                ? 'bg-pink-500 text-white shadow-lg scale-110 animate-pulse-slow' 
                : 'bg-white/80 text-gray-600 hover:bg-pink-500 hover:text-white'
            } hover:scale-125 hover:shadow-xl`}
          >
            <Heart className="w-4 h-4" />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="p-3 rounded-full bg-white/80 text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300 backdrop-blur-sm hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-gray-800 mb-3 line-clamp-2 text-lg group-hover:text-purple-600 transition-colors duration-300">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
        <div className="flex items-center mb-4">
          <div className="flex items-center space-x-1">
            {renderStars(product.rating.rate)}
          </div>
          <span className="text-xs text-gray-500 ml-2 font-medium">({product.rating.count})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => onAddToCart(product.id)}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 ${
              isInCart
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                : 'bg-gradient-primary text-white hover:shadow-purple-300'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{isInCart ? 'Added ✓' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}