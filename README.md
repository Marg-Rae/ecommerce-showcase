# E-Commerce Showcase

A modern, responsive e-commerce product showcase built with Next.js 15, React 18, TypeScript, and Tailwind CSS. This application demonstrates a complete product browsing experience with search, filtering, sorting, favorites, and shopping cart functionality.

## ✨ Live Demo

Experience the beautiful, animated ecommerce showcase with:
- 🎨 Stunning gradient themes and glass morphism effects
- ✨ Smooth, professional animations and micro-interactions
- 📱 Fully responsive design optimized for all devices
- 🛍️ Complete shopping experience with cart and favorites

## Features

### 🛍️ Product Catalog
- Grid and list view modes with smooth transitions
- Responsive product cards with hover effects and animations
- Product images, ratings, and detailed descriptions
- Real-time loading states with shimmer effects

### 🔍 Search & Filtering
- Real-time search across product titles and descriptions
- Category-based filtering with emoji indicators
- Multiple sorting options (name, price, rating)
- Dynamic filter combinations with visual feedback

### ❤️ Favorites System
- Add/remove products from favorites with animated hearts
- Dedicated favorites view with gradient styling
- Persistent favorites state across sessions
- Visual indicators and pulsing animations

### 🛒 Shopping Cart
- Add products to cart with quantity management
- Beautiful slide-out cart panel with backdrop blur
- Update quantities and remove items with smooth animations
- Cart persistence and real-time total calculation
- Animated cart indicators in header

### 📱 Responsive Design
- Mobile-first responsive layout
- Adaptive grid system (1-4 columns based on screen size)
- Touch-friendly interactions and buttons
- Optimized spacing and typography for all devices

### 🎨 Modern UI/UX
- Purple-pink gradient theme with glass morphism
- Smooth entrance animations (fadeInUp, slideInRight, etc.)
- Hover effects with scale and shadow transforms
- Intuitive navigation with visual feedback
- Professional loading states and micro-animations

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Next.js built-in bundler
- **Animations**: Custom CSS animations with Tailwind

## Project Structure

```
ecommerce-showcase/
├── app/
│   ├── globals.css          # Global styles, animations, and Tailwind utilities
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page with enhanced animations
├── components/
│   ├── Cart.tsx             # Animated shopping cart slide-out panel
│   ├── Header.tsx           # Enhanced navigation with glass morphism
│   ├── ProductCard.tsx      # Beautiful product cards with hover effects
│   └── SearchBar.tsx        # Styled search and filter controls
├── data/
│   └── mockData.ts          # Comprehensive mock product data (12 items)
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   └── helpers.ts           # Utility functions for filtering and formatting
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Extended Tailwind configuration with custom colors
├── tsconfig.json            # TypeScript configuration
└── next.config.js           # Next.js configuration
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Marg-Rae/ecommerce-showcase.git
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

### Build for Production

```bash
npm run build
npm run start
```

## Usage Guide

### Browsing Products
- Products load automatically with staggered entrance animations
- Switch between grid and list views using the animated header controls
- Use the enhanced search bar to find specific products
- Filter by category using the dropdown with emoji indicators
- Sort products by name, price, or rating

### Managing Favorites
- Click the animated heart icon on any product to add/remove from favorites
- Click the pulsing heart icon in the header to view only favorite products
- The favorites counter shows the total number with animated badges

### Shopping Cart Experience
- Click "Add to Cart" to add products with smooth button animations
- Click the cart icon in the header to open the beautiful slide-out cart panel
- Adjust quantities using the styled +/- buttons
- Remove items using the trash icon with hover effects
- Clear the entire cart with the "Clear Cart" button
- Enjoy the animated checkout button with gradient styling

## Customization

### Adding New Products
Edit `data/mockData.ts` to add new products:

```typescript
{
  id: 13,
  title: "Your Product Name",
  price: 99.99,
  description: "Product description here",
  category: "your-category",
  image: "/api/placeholder/300/300",
  rating: { rate: 4.5, count: 100 }
}
```

### Styling Customization
- **Colors**: Modify the gradient themes in `tailwind.config.js`
- **Animations**: Add new animations in `globals.css`
- **Components**: Update Tailwind classes in component files
- **Layout**: Adjust spacing and sizing with Tailwind utilities

### Adding Features
- Components are modular and easy to extend
- Add new product fields by updating the `Product` type in `types/index.ts`
- Implement new filters by extending the helper functions in `utils/helpers.ts`
- Create new animations by adding them to `globals.css`

## Performance Features

- **Code Splitting**: Automatic with Next.js App Router
- **Optimized Animations**: Hardware-accelerated CSS transforms
- **Responsive Images**: Ready for Next.js Image component
- **Bundle Optimization**: Tree shaking and minification
- **Loading States**: Smooth UX with shimmer effects and spinners

## Browser Support

- Chrome (latest) ✅
- Firefox (latest) ✅
- Safari (latest) ✅
- Edge (latest) ✅
- Mobile browsers ✅

## Deployment

This project is optimized for deployment on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Cloudflare Pages**
- Any static hosting platform

```bash
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- **Design Inspiration**: Modern e-commerce platforms and design systems
- **Built with**: [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Lucide Icons](https://lucide.dev/)
- **Animations**: Custom CSS animations with hardware acceleration
- **Placeholder Images**: [Placeholder API](https://placeholder.com/)

## Author

**Margaret Ketter**
- Demonstrating modern React development skills
- Advanced state management and e-commerce functionality
- Professional UI/UX design with animations
- TypeScript and Next.js expertise

---

**Happy shopping with style! 🛍️✨**
