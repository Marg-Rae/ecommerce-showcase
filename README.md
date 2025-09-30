# E-Commerce Showcase

A modern, responsive e-commerce product showcase built with Next.js 15, React 18, TypeScript, and Tailwind CSS. This application demonstrates a complete product browsing experience with search, filtering, sorting, favorites, and shopping cart functionality.

## Features

### 🛍️ Product Catalog
- Grid and list view modes
- Responsive product cards with hover effects
- Product images, ratings, and detailed descriptions
- Real-time loading states and animations

### 🔍 Search & Filtering
- Real-time search across product titles and descriptions
- Category-based filtering
- Multiple sorting options (name, price, rating)
- Dynamic filter combinations

### ❤️ Favorites
- Add/remove products from favorites
- Dedicated favorites view
- Persistent favorites state
- Visual indicators for favorited items

### 🛒 Shopping Cart
- Add products to cart with quantity management
- Slide-out cart panel
- Update quantities and remove items
- Cart persistence and total calculation
- Visual cart indicators in header

### 📱 Responsive Design
- Mobile-first responsive layout
- Adaptive grid system
- Touch-friendly interactions
- Optimized for all screen sizes

### 🎨 Modern UI/UX
- Clean, minimalist design
- Smooth animations and transitions
- Consistent color scheme
- Intuitive navigation

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Next.js built-in bundler

## Project Structure

```
ecommerce-showcase/
├── app/
│   ├── globals.css          # Global styles and Tailwind utilities
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── Cart.tsx             # Shopping cart slide-out panel
│   ├── Header.tsx           # Navigation header with cart/favorites
│   ├── ProductCard.tsx      # Individual product card component
│   └── SearchBar.tsx        # Search and filter controls
├── data/
│   └── mockData.ts          # Mock product data
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   └── helpers.ts           # Utility functions
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Navigate to the project directory**:
   ```bash
   cd ecommerce-showcase
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit [http://localhost:3000](http://localhost:3000)
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features Demonstrated

- **React State Management**: Complex state management with multiple filters and cart functionality
- **Product Filtering**: Search, category filtering, and sorting capabilities
- **Responsive Design**: Adaptive layouts for desktop and mobile devices
- **Interactive UI**: Cart management, favorites, and view mode switching
- **Modern UX**: Smooth transitions, loading states, and user feedback

## Key Components

- **Product Grid/List**: Displays products in different view modes
- **Search & Filters**: Real-time filtering and sorting
- **Shopping Cart**: Add to cart functionality with item counter
- **Favorites**: Toggle favorites with visual feedback
- **Rating System**: Star ratings display for products

## Deployment

This app can be deployed to Vercel, Netlify, or any static hosting platform.

```bash
npm run build
```

## Author

Built by Margaret Ketter to demonstrate modern React development skills, state management, and e-commerce functionality implementation.