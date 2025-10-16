import { VRDesign } from './types';

export const vrDesigns: VRDesign[] = [
  {
    id: 'cyber-city-explorer',
    title: 'Cyber City Explorer',
    description: 'An immersive cyberpunk VR experience where players navigate through a neon-lit futuristic city. Features advanced lighting effects, interactive NPCs, and a compelling storyline set in 2087. Players can hack systems, drive flying vehicles, and explore multiple districts each with unique gameplay mechanics.',
    shortDescription: 'Immersive cyberpunk VR experience with neon-lit futuristic city exploration and advanced gameplay mechanics.',
    category: 'gaming',
    createdDate: '2024-10-01',
    tools: ['Unity', 'Blender', 'Substance Painter', 'Photoshop'],
    technicalSpecs: {
      platform: ['Oculus Rift', 'HTC Vive', 'Valve Index'],
      resolution: '2160x1200',
      frameRate: '90 fps',
      developmentTime: '8 months',
      teamSize: 4,
      features: ['Hand tracking', 'Spatial audio', 'Physics simulation', 'Dynamic lighting']
    },
    images: {
      thumbnail: '/images/thumbnails/cyber-city-thumb.jpg',
      hero: '/images/designs/cyber-city-hero.jpg',
      gallery: [
        '/images/designs/cyber-city-1.jpg',
        '/images/designs/cyber-city-2.jpg',
        '/images/designs/cyber-city-3.jpg',
        '/images/designs/cyber-city-4.jpg'
      ]
    },
    featured: true,
    tags: ['cyberpunk', 'open-world', 'adventure', 'sci-fi']
  },
  {
    id: 'modern-villa-walkthrough',
    title: 'Modern Villa Walkthrough',
    description: 'A photorealistic VR architectural visualization of a luxury modern villa. Clients can walk through every room, change materials and lighting in real-time, and experience the space before construction. Features accurate spatial measurements and high-quality material rendering.',
    shortDescription: 'Photorealistic VR architectural visualization with real-time material and lighting customization.',
    category: 'architecture',
    createdDate: '2024-09-15',
    tools: ['Unreal Engine', '3ds Max', 'V-Ray', 'AutoCAD'],
    technicalSpecs: {
      platform: ['Oculus Quest 2', 'HTC Vive Pro'],
      resolution: '2880x1700',
      frameRate: '72 fps',
      developmentTime: '6 months',
      teamSize: 3,
      features: ['Real-time ray tracing', 'Material swapping', 'Lighting control', 'Measurement tools']
    },
    images: {
      thumbnail: '/images/thumbnails/villa-thumb.jpg',
      hero: '/images/designs/villa-hero.jpg',
      gallery: [
        '/images/designs/villa-1.jpg',
        '/images/designs/villa-2.jpg',
        '/images/designs/villa-3.jpg'
      ],
      vr360: '/images/designs/villa-360.jpg'
    },
    featured: true,
    tags: ['realistic', 'luxury', 'interactive', 'real-estate']
  },
  {
    id: 'abstract-art-gallery',
    title: 'Abstract Art Gallery',
    description: 'An innovative VR art installation featuring interactive abstract sculptures that respond to user presence and gestures. Visitors can manipulate colors, shapes, and sounds to create unique artistic experiences. Each piece evolves based on collective user interactions.',
    shortDescription: 'Interactive VR art installation with gesture-responsive abstract sculptures and collaborative creation.',
    category: 'art',
    createdDate: '2024-08-20',
    tools: ['TouchDesigner', 'Maya', 'Houdini', 'Max/MSP'],
    technicalSpecs: {
      platform: ['Oculus Quest 3', 'HTC Vive'],
      resolution: '2064x2208',
      frameRate: '90 fps',
      developmentTime: '4 months',
      teamSize: 2,
      features: ['Gesture recognition', 'Procedural generation', 'Audio synthesis', 'Particle systems']
    },
    images: {
      thumbnail: '/images/thumbnails/art-gallery-thumb.jpg',
      hero: '/images/designs/art-gallery-hero.jpg',
      gallery: [
        '/images/designs/art-gallery-1.jpg',
        '/images/designs/art-gallery-2.jpg',
        '/images/designs/art-gallery-3.jpg'
      ]
    },
    featured: false,
    tags: ['interactive', 'procedural', 'collaborative', 'experimental']
  },
  {
    id: 'anatomy-learning-vr',
    title: 'Human Anatomy Learning VR',
    description: 'An educational VR application for medical students to explore human anatomy in 3D. Features detailed organ systems, interactive dissection tools, and guided learning modules. Students can zoom into cellular levels and observe physiological processes in real-time.',
    shortDescription: 'Educational VR app for medical students with interactive 3D anatomy exploration and guided learning.',
    category: 'educational',
    createdDate: '2024-07-10',
    tools: ['Unity', 'Maya', 'ZBrush', 'Adobe Creative Suite'],
    technicalSpecs: {
      platform: ['Oculus Quest 2', 'Pico 4'],
      resolution: '1832x1920',
      frameRate: '72 fps',
      developmentTime: '10 months',
      teamSize: 6,
      features: ['3D dissection', 'Voice narration', 'Progress tracking', 'Multi-user collaboration']
    },
    images: {
      thumbnail: '/images/thumbnails/anatomy-thumb.jpg',
      hero: '/images/designs/anatomy-hero.jpg',
      gallery: [
        '/images/designs/anatomy-1.jpg',
        '/images/designs/anatomy-2.jpg',
        '/images/designs/anatomy-3.jpg',
        '/images/designs/anatomy-4.jpg'
      ]
    },
    featured: true,
    tags: ['medical', 'educational', 'scientific', 'interactive']
  },
  {
    id: 'electric-vehicle-prototype',
    title: 'Electric Vehicle Prototype',
    description: 'VR product design visualization for a next-generation electric vehicle. Designers and stakeholders can explore interior/exterior design options, test ergonomics, and visualize different color schemes. Includes technical specifications and performance data overlay.',
    shortDescription: 'VR product visualization for electric vehicle design with interactive customization and technical specs.',
    category: 'product-design',
    createdDate: '2024-06-25',
    tools: ['Unreal Engine', 'Fusion 360', 'KeyShot', 'Rhino'],
    technicalSpecs: {
      platform: ['HTC Vive Pro 2', 'Varjo Aero'],
      resolution: '2448x2448',
      frameRate: '90 fps',
      developmentTime: '5 months',
      teamSize: 5,
      features: ['CAD integration', 'Material preview', 'Ergonomic testing', 'Data visualization']
    },
    images: {
      thumbnail: '/images/thumbnails/ev-prototype-thumb.jpg',
      hero: '/images/designs/ev-prototype-hero.jpg',
      gallery: [
        '/images/designs/ev-prototype-1.jpg',
        '/images/designs/ev-prototype-2.jpg',
        '/images/designs/ev-prototype-3.jpg'
      ]
    },
    featured: false,
    tags: ['automotive', 'sustainable', 'prototype', 'ergonomic']
  }
];

// Helper functions for working with VR designs data
export function getDesignById(id: string): VRDesign | undefined {
  return vrDesigns.find(design => design.id === id);
}

export function getDesignsByCategory(category: string): VRDesign[] {
  return vrDesigns.filter(design => design.category === category);
}

export function getFeaturedDesigns(): VRDesign[] {
  return vrDesigns.filter(design => design.featured);
}

export function getRecentDesigns(limit: number = 3): VRDesign[] {
  return [...vrDesigns]
    .sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime())
    .slice(0, limit);
}

export function searchDesigns(query: string): VRDesign[] {
  const searchTerm = query.toLowerCase();
  return vrDesigns.filter(design => 
    design.title.toLowerCase().includes(searchTerm) ||
    design.description.toLowerCase().includes(searchTerm) ||
    design.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
}

export default vrDesigns;