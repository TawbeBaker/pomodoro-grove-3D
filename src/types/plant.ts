// Enhanced plant types for the 3D Pomodoro Garden

export type PlantSize = 'small' | 'medium' | 'large';
export type PlantCategory = 'houseplant' | 'succulent' | 'cactus' | 'vine' | 'decorative';

export interface PlantType {
  id: string;
  name: string;
  category: PlantCategory;
  description: string;
  // Model paths for different sizes
  models: {
    small?: string;
    medium?: string;
    large?: string;
  };
  // Unlock requirements
  requiresDedication: number; // Minutes of study needed to unlock
  cost: number; // Focus points to purchase
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  // Visual properties
  baseScale: number;
  colors?: string[]; // For variant support
}

export interface PlantInstance {
  id: string; // Unique instance ID
  typeId: string; // References PlantType
  position: [number, number, number]; // 3D position in the garden
  rotation: [number, number, number]; // 3D rotation
  scale: number; // Scale multiplier
  size: PlantSize; // Current growth stage
  growthProgress: number; // 0-100, progress to next size
  placedAt: number; // Timestamp
  lastWateredAt?: number; // For future watering mechanic
  experience: number; // Grows from completed Pomodoro sessions
}

export interface GardenState {
  plants: PlantInstance[];
  focusPoints: number;
  unlockedPlantTypes: string[];
  totalPlantsPlaced: number;
  gardenLevel: number;
}

// Plant catalog with all available plants
export const PLANT_CATALOG: PlantType[] = [
  // Houseplants - Common
  {
    id: 'monstera',
    name: 'Monstera',
    category: 'houseplant',
    description: 'A beautiful tropical plant with distinctive split leaves',
    models: {
      small: '/assets/models/gltf/monstera_plant_small_potted.gltf',
      medium: '/assets/models/gltf/monstera_plant_medium_potted.gltf',
      large: '/assets/models/gltf/monstera_plant_large_potted.gltf',
    },
    requiresDedication: 0,
    cost: 10,
    rarity: 'common',
    baseScale: 1.0,
  },
  {
    id: 'alocasia',
    name: 'Alocasia',
    category: 'houseplant',
    description: 'Arrow-leaf tropical that loves bright light',
    models: {
      small: '/assets/models/gltf/monstera_leaf_small_A.gltf',
      medium: '/assets/models/gltf/monstera_leaf_medium_A.gltf',
      large: '/assets/models/gltf/monstera_leaf_large_A.gltf',
    },
    requiresDedication: 8,
    cost: 18,
    rarity: 'common',
    baseScale: 1.0,
  },
  {
    id: 'pothos',
    name: 'Pothos',
    category: 'houseplant',
    description: 'Easy-care trailing plant with heart-shaped leaves',
    models: {
      small: '/assets/models/gltf/pothos_plant_small_potted.gltf',
      medium: '/assets/models/gltf/pothos_plant_medium_potted.gltf',
      large: '/assets/models/gltf/pothos_plant_large_potted.gltf',
    },
    requiresDedication: 0,
    cost: 10,
    rarity: 'common',
    baseScale: 1.0,
  },
  {
    id: 'sansevieria',
    name: 'Snake Plant',
    category: 'houseplant',
    description: 'Hardy succulent with tall, sword-like leaves',
    models: {
      small: '/assets/models/gltf/sansevieria_plant_small_potted.gltf',
      medium: '/assets/models/gltf/sansevieria_plant_medium_potted.gltf',
      large: '/assets/models/gltf/sansevieria_plant_large_potted.gltf',
    },
    requiresDedication: 5,
    cost: 15,
    rarity: 'common',
    baseScale: 1.0,
  },
  {
    id: 'zzplant',
    name: 'ZZ Plant',
    category: 'houseplant',
    description: 'Glossy-leaved plant that thrives on neglect',
    models: {
      small: '/assets/models/gltf/zzplant_plant_small_potted.gltf',
      medium: '/assets/models/gltf/zzplant_plant_medium_potted.gltf',
      large: '/assets/models/gltf/zzplant_plant_large_potted.gltf',
    },
    requiresDedication: 10,
    cost: 20,
    rarity: 'uncommon',
    baseScale: 1.0,
  },
  {
    id: 'yucca',
    name: 'Yucca',
    category: 'houseplant',
    description: 'Dramatic desert plant with spiky leaves',
    models: {
      small: '/assets/models/gltf/yucca_plant_small_potted.gltf',
      medium: '/assets/models/gltf/yucca_plant_medium_potted.gltf',
      large: '/assets/models/gltf/yucca_plant_large_potted.gltf',
    },
    requiresDedication: 15,
    cost: 25,
    rarity: 'uncommon',
    baseScale: 1.0,
  },
  // Cacti & Succulents
  {
    id: 'cactus_a',
    name: 'Desert Cactus',
    category: 'cactus',
    description: 'Classic spiky cactus from arid regions',
    models: {
      small: '/assets/models/gltf/cactus_A.gltf',
    },
    requiresDedication: 20,
    cost: 30,
    rarity: 'uncommon',
    baseScale: 1.0,
  },
  {
    id: 'cactus_b',
    name: 'Moon Cactus',
    category: 'cactus',
    description: 'Compact cactus with a vivid bloom top',
    models: {
      small: '/assets/models/gltf/cactus_B.gltf',
    },
    requiresDedication: 24,
    cost: 32,
    rarity: 'uncommon',
    baseScale: 1.0,
  },
  {
    id: 'cactus_c',
    name: 'Tall Column',
    category: 'cactus',
    description: 'Tall ribbed columnar cactus for strong silhouettes',
    models: {
      small: '/assets/models/gltf/cactus_C.gltf',
    },
    requiresDedication: 28,
    cost: 36,
    rarity: 'rare',
    baseScale: 1.1,
  },
  {
    id: 'cactus_d',
    name: 'Golden Barrel',
    category: 'cactus',
    description: 'Rounded golden barrel cactus with dense spines',
    models: {
      small: '/assets/models/gltf/cactus_D.gltf',
    },
    requiresDedication: 32,
    cost: 40,
    rarity: 'rare',
    baseScale: 1.05,
  },
  {
    id: 'succulent_b',
    name: 'Succulent',
    category: 'succulent',
    description: 'Colorful water-storing desert plant',
    models: {
      small: '/assets/models/gltf/succulent_B.gltf',
    },
    requiresDedication: 25,
    cost: 35,
    rarity: 'rare',
    baseScale: 1.0,
  },
  {
    id: 'succulent_a',
    name: 'Rosette Aloe',
    category: 'succulent',
    description: 'Neat rosette leaves with a pastel finish',
    models: {
      small: '/assets/models/gltf/succulent_A.gltf',
    },
    requiresDedication: 18,
    cost: 24,
    rarity: 'uncommon',
    baseScale: 1.0,
  },
  {
    id: 'succulent_c',
    name: 'Striped Haworthia',
    category: 'succulent',
    description: 'Striped leaves with sculptural form',
    models: {
      small: '/assets/models/gltf/succulent_C.gltf',
    },
    requiresDedication: 30,
    cost: 38,
    rarity: 'rare',
    baseScale: 1.0,
  },
  {
    id: 'succulent_d',
    name: 'Pearl Succulent',
    category: 'succulent',
    description: 'Clustered beads of foliage for texture',
    models: {
      small: '/assets/models/gltf/succulent_D.gltf',
    },
    requiresDedication: 34,
    cost: 42,
    rarity: 'rare',
    baseScale: 1.05,
  },
  // Vines
  {
    id: 'pothos_vine',
    name: 'Pothos Vine',
    category: 'vine',
    description: 'Cascading vine with lush foliage',
    models: {
      small: '/assets/models/gltf/pothos_vine_small_A.gltf',
      medium: '/assets/models/gltf/pothos_vine_medium_A.gltf',
      large: '/assets/models/gltf/pothos_vine_large_A.gltf',
    },
    requiresDedication: 30,
    cost: 40,
    rarity: 'rare',
    baseScale: 1.0,
  },
  // Decorative props
  {
    id: 'watering_can',
    name: 'Watering Can',
    category: 'decorative',
    description: 'A tidy can to dress your grove',
    models: {
      small: '/assets/models/gltf/watering_can_A.gltf',
    },
    requiresDedication: 0,
    cost: 8,
    rarity: 'common',
    baseScale: 0.9,
  },
  {
    id: 'garden_shovel',
    name: 'Garden Shovel',
    category: 'decorative',
    description: 'A shovel ready for planting day',
    models: {
      small: '/assets/models/gltf/shovel.gltf',
    },
    requiresDedication: 12,
    cost: 12,
    rarity: 'common',
    baseScale: 0.9,
  },
];
