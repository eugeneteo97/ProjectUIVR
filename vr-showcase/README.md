# VR Design Showcase

A modern, responsive portfolio website showcasing VR design projects with Temu-inspired colorful UI design.

## Features

- 🎨 **Temu-Style Design**: Vibrant color palette with modern gradients and shadows
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **Static Export**: Optimized for fast loading and easy deployment
- 🎮 **VR Showcase**: Display VR projects across Gaming, Architecture, Art, Educational, and Product Design
- 🔍 **TypeScript**: Full type safety and excellent developer experience
- 🎯 **Accessibility**: WCAG compliant with keyboard navigation support

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Temu color palette
- **Animations**: Framer Motion (ready for implementation)
- **Build**: Static export for deployment

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   └── layout/         # Layout components
├── data/               # Mock data and types
└── lib/                # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd vr-showcase
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Build and Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized static export in the `out/` directory.

### Test Production Build Locally

```bash
# Serve the built files
cd out
python -m http.server 8080
# Or use any static file server
```

### Deploy to Static Hosting

The `out/` directory contains all static files ready for deployment to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `out/` folder
- **GitHub Pages**: Upload contents of `out/` to gh-pages branch
- **Any static host**: Upload contents of `out/` directory

## Performance

- ✅ **113KB First Load JS** - Optimized bundle size
- ✅ **Static Export** - No server required
- ✅ **Image Optimization** - Configured for web performance
- ✅ **Code Splitting** - Automatic by Next.js

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Color Palette (Temu-Inspired)

```css
/* Primary Colors */
--temu-orange: #FF6B35
--temu-blue: #004E89
--temu-green: #4CAF50
--temu-red: #E53E3E
--temu-purple: #9F7AEA
```

## Current Status

✅ **MVP Complete**: Homepage with hero, categories, featured projects  
🚀 **Production Ready**: Static build tested and optimized  
📱 **Responsive**: Works on mobile, tablet, and desktop  
🎨 **Styled**: Temu-inspired colorful design implemented  

## Next Steps

- [ ] Add individual project detail pages
- [ ] Implement category filtering
- [ ] Add Framer Motion animations
- [ ] Create image gallery components
- [ ] Add contact form functionality

## Contact

**Eugene** - VR Designer & Developer
- 📧 Email: [Add your email]
- 💼 LinkedIn: [Add your LinkedIn]
- 📄 Portfolio: [Download link]

---

Built with ❤️ using Next.js and Tailwind CSS

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
