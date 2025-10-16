// Type definitions for the VR Design Showcase

export interface VRDesign {
  id: string;
  title: string;
  description: string;
  shortDescription: string; // For card display (max 150 chars)
  category: CategoryType;
  createdDate: string; // ISO date string
  tools: string[]; // e.g., ["Unity", "Blender", "Maya"]
  technicalSpecs: TechnicalSpecs;
  images: ImageGallery;
  featured: boolean; // Whether to highlight this design
  tags: string[]; // Additional tags for filtering
}

export interface Category {
  id: CategoryType;
  name: string;
  description: string;
  icon: string; // Icon name or emoji
  color: string; // Tailwind color class
  count?: number; // Number of designs in this category
}

export interface ImageGallery {
  thumbnail: string; // 400x300px for cards
  hero: string; // 1200x800px for detail pages
  gallery: string[]; // Additional high-res images
  vr360?: string; // Optional 360° panoramic image
}

export interface TechnicalSpecs {
  platform: string[]; // e.g., ["Oculus", "HTC Vive", "Mobile VR"]
  resolution: string; // e.g., "2160x1200"
  frameRate: string; // e.g., "90 fps"
  developmentTime: string; // e.g., "3 months"
  teamSize: number;
  features: string[]; // Key features of the VR experience
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  portfolio?: string; // URL to downloadable portfolio PDF
  bio: string; // 2-3 sentence professional bio
}

// Category types for type safety
export type CategoryType = 
  | 'gaming' 
  | 'architecture' 
  | 'art' 
  | 'educational' 
  | 'product-design';

// Predefined categories
export const categories: Category[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Immersive gaming experiences and interactive entertainment',
    icon: '🎮',
    color: 'bg-temu-orange'
  },
  {
    id: 'architecture',
    name: 'Architecture',
    description: 'Architectural visualizations and real estate walkthroughs',
    icon: '🏗️',
    color: 'bg-temu-blue'
  },
  {
    id: 'art',
    name: 'Art',
    description: 'Creative art installations and immersive galleries',
    icon: '🎨',
    color: 'bg-temu-purple'
  },
  {
    id: 'educational',
    name: 'Educational',
    description: 'Learning experiences and training simulations',
    icon: '📚',
    color: 'bg-temu-green'
  },
  {
    id: 'product-design',
    name: 'Product Design',
    description: 'Product demonstrations and design prototypes',
    icon: '📱',
    color: 'bg-temu-red'
  }
];

// Filter state for the gallery
export interface FilterState {
  categories: CategoryType[];
  searchTerm?: string;
  sortBy: 'date' | 'title' | 'category';
  sortOrder: 'asc' | 'desc';
}

// UI component props
export interface DesignCardProps {
  design: VRDesign;
  onClick: (design: VRDesign) => void;
  className?: string;
}

export interface CategoryFilterProps {
  categories: Category[];
  selectedCategories: CategoryType[];
  onCategoryChange: (categories: CategoryType[]) => void;
  className?: string;
}

export interface DesignGridProps {
  designs: VRDesign[];
  onDesignClick: (design: VRDesign) => void;
  loading?: boolean;
  className?: string;
}

// API response types (for future API integration)
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  total?: number; // For pagination
}

// SEO and metadata types
export interface PageMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

// Analytics event types
export interface AnalyticsEvent {
  action: 'view_design' | 'filter_category' | 'contact_click' | 'download_portfolio';
  category: string;
  label?: string;
  value?: number;
}

// Loading and error states
export interface LoadingState {
  isLoading: boolean;
  error?: string;
  retryCount?: number;
}

// Form types for contact
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}