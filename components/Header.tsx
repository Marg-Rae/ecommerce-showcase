'use client';

import { ShoppingCart, Heart, Grid, List } from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  cartItemCount: number;
  favoriteCount: number;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onCartOpen: () => void;
  onShowFavorites: () => void;
}

export default function Header({
  cartItemCount,
  favoriteCount,
  viewMode,
  onViewModeChange,
  onCartOpen,
  onShowFavorites
}: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-40 border-b border-purple-100">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="animate-fadeInScale">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ✨ E-Commerce Showcase
            </h1>
            <p className="text-gray-600 text-sm font-medium">Discover amazing products with style</p>
          </div>
          
          <div className="flex items-center space-x-4 animate-slideInRight">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-1 shadow-md">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`p-3 rounded-lg transition-all duration-300 ${
                  viewMode === 'grid' 
                    ? 'bg-white shadow-lg text-purple-600 scale-105' 
                    : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                }`}
                title="Grid View"
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => onViewModeChange('list')}
                className={`p-3 rounded-lg transition-all duration-300 ${
                  viewMode === 'list' 
                    ? 'bg-white shadow-lg text-purple-600 scale-105' 
                    : 'text-gray-600 hover:text-purple-600 hover:bg-white/50'
                }`}
                title="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Favorites */}
            <button
              onClick={onShowFavorites}
              className="relative p-4 text-gray-600 hover:text-pink-500 transition-all duration-300 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 group"
              title="Favorites"
            >
              <Heart className={`w-6 h-6 transition-all duration-300 ${favoriteCount > 0 ? 'text-pink-500 fill-current animate-pulse-slow' : 'group-hover:scale-110'}`} />
              {favoriteCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {favoriteCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={onCartOpen}
              className="relative p-4 text-gray-600 hover:text-purple-600 transition-all duration-300 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 group"
              title="Shopping Cart"
            >
              <ShoppingCart className={`w-6 h-6 transition-all duration-300 ${cartItemCount > 0 ? 'text-purple-600 animate-pulse-slow' : 'group-hover:scale-110'}`} />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-primary text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-lg animate-pulse">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}