import { Category, CategoryType } from './types';

export const categories: Category[] = [
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Immersive VR gaming experiences and interactive entertainment',
    icon: '🎮',
    color: 'temu-purple-500',
  },
  {
    id: 'architecture',
    name: 'Architecture',
    description: 'Virtual architectural walkthroughs and design visualization',
    icon: '🏗️',
    color: 'temu-blue-500',
  },
  {
    id: 'art',
    name: 'Art',
    description: 'Creative VR art installations and digital galleries',
    icon: '🎨',
    color: 'temu-red-500',
  },
  {
    id: 'educational',
    name: 'Educational',
    description: 'VR learning experiences and training simulations',
    icon: '📚',
    color: 'temu-green-500',
  },
  {
    id: 'product-design',
    name: 'Product Design',
    description: 'VR prototyping and product visualization experiences',
    icon: '📦',
    color: 'temu-orange-500',
  },
];

// Helper function to get category by ID
export function getCategoryById(id: CategoryType): Category | undefined {
  return categories.find(category => category.id === id);
}

// Helper function to get category colors for UI
export function getCategoryColor(categoryId: CategoryType): string {
  const category = getCategoryById(categoryId);
  return category?.color || 'temu-blue-500';
}

// Helper function to get category icon
export function getCategoryIcon(categoryId: CategoryType): string {
  const category = getCategoryById(categoryId);
  return category?.icon || '📱';
}

// Get all category IDs as array
export const categoryIds: CategoryType[] = categories.map(cat => cat.id);

// Category display names mapping
export const categoryDisplayNames: Record<CategoryType, string> = {
  'gaming': 'Gaming',
  'architecture': 'Architecture', 
  'art': 'Art',
  'educational': 'Educational',
  'product-design': 'Product Design',
};

export default categories;