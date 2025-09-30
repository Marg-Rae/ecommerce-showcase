'use client';

import { Search, Filter } from 'lucide-react';
import { SortOption } from '../types';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export default function SearchBar({
  searchTerm,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange
}: SearchBarProps) {
  return (
    <div className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow-xl mb-8 border border-purple-100">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Search Input */}
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5 transition-colors group-focus-within:text-purple-600" />
          <input
            type="text"
            placeholder="Search for amazing products..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-2 border-purple-100 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all duration-300 text-gray-700 placeholder-gray-400 bg-white/80 hover:bg-white focus:bg-white"
          />
        </div>

        {/* Category Filter */}
        <div className="relative group">
          <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5 transition-colors group-focus-within:text-purple-600" />
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="pl-12 pr-10 py-4 border-2 border-purple-100 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 bg-white/80 hover:bg-white focus:bg-white min-w-[180px] text-gray-700 transition-all duration-300 cursor-pointer"
          >
            {categories.map((category) => (
              <option key={category} value={category} className="py-2">
                {category === 'all' ? '🏷️ All Categories' : `📦 ${category.charAt(0).toUpperCase() + category.slice(1)}`}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Options */}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="px-6 py-4 border-2 border-purple-100 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 bg-white/80 hover:bg-white focus:bg-white min-w-[180px] text-gray-700 transition-all duration-300 cursor-pointer"
        >
          <option value="name">🔤 Sort by Name</option>
          <option value="price-asc">💰 Price: Low to High</option>
          <option value="price-desc">💎 Price: High to Low</option>
          <option value="rating">⭐ Sort by Rating</option>
        </select>
      </div>
    </div>
  );
}