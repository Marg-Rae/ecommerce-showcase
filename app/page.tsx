'use client';

import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Product, CartItem, ViewMode, SortOption } from '../types';
import { filterProducts, sortProducts, getUniqueCategories } from '../utils/helpers';
import { mockProducts } from '../data/mockData';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import Cart from '../components/Cart';

export default function EcommerceShowcase() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showFavorites, setShowFavorites] = useState(false);

  // Initialize products
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = filterProducts(products, searchTerm, selectedCategory);
    
    if (showFavorites) {
      filtered = filtered.filter(product => favorites.includes(product.id));
    }
    
    filtered = sortProducts(filtered, sortBy);
    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, sortBy, showFavorites, favorites]);

  const addToCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === productId);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { product, quantity: 1 }];
      }
    });
  };

  const updateCartQuantity = (productId: number, quantity: number) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }

    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (productId: number) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const categories = getUniqueCategories(products);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isProductInCart = (productId: number) => cart.some(item => item.product.id === productId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Header
        cartItemCount={cartItemCount}
        favoriteCount={favorites.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onCartOpen={() => setIsCartOpen(true)}
        onShowFavorites={() => setShowFavorites(!showFavorites)}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="animate-fadeInUp">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        {showFavorites && (
          <div className="mb-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl shadow-lg animate-slideInRight">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">❤️</span>
                </div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Showing Favorites ({favorites.length})
                </h2>
              </div>
              <button
                onClick={() => setShowFavorites(false)}
                className="px-4 py-2 bg-white text-purple-600 hover:text-purple-800 text-sm font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Show All Products
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-16">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto mb-6 animate-pulse-slow"></div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-600 text-lg font-medium">Loading amazing products...</p>
          </div>
        ) : (
          <div className={`grid gap-8 ${
            viewMode === 'grid'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              : 'grid-cols-1'
          }`}>
            {filteredProducts.map((product, index) => (
              <div 
                key={product.id} 
                className="animate-fadeInScale"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard
                  product={product}
                  viewMode={viewMode}
                  isInCart={isProductInCart(product.id)}
                  isFavorite={favorites.includes(product.id)}
                  onAddToCart={addToCart}
                  onToggleFavorite={toggleFavorite}
                />
              </div>
            ))}
          </div>
        )}

        {filteredProducts.length === 0 && !loading && (
          <div className="text-center py-20 animate-fadeInUp">
            <div className="relative mb-8">
              <Search className="w-32 h-32 text-gray-300 mx-auto animate-float" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-4">No products found</h3>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              {showFavorites 
                ? "You haven't added any favorites yet. Start exploring and click the heart icon on products you love!" 
                : "Try adjusting your search or filter criteria to discover amazing products"
              }
            </p>
          </div>
        )}
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
    </div>
  );
}