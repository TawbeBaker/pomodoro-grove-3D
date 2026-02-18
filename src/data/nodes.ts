import type { NodeDefinition } from '../types';

// All available growth nodes in Focus Grove
export const nodeDefinitions: NodeDefinition[] = [
  // === MEADOW ZONE ===

  // Grass patches (foundational)
  {
    id: 'grass-patch-1',
    name: 'Grass Patch',
    type: 'environment',
    zone: 'meadow',
    description: 'Soft green grass, the first sign of life',
    position: { x: 20, y: 60 },
    stages: [
      { id: 'sprout', name: 'Sprouts', description: 'Tiny blades emerging', focusCost: 5, visualState: 'grass-sprout' },
      { id: 'patch', name: 'Patch', description: 'A small green patch', focusCost: 10, visualState: 'grass-patch' },
      { id: 'lush', name: 'Lush Grass', description: 'Vibrant and healthy', focusCost: 15, visualState: 'grass-lush' },
    ],
    rarity: 'common',
  },

  {
    id: 'grass-patch-2',
    name: 'Grass Patch',
    type: 'environment',
    zone: 'meadow',
    description: 'Another patch of growing grass',
    position: { x: 65, y: 65 },
    stages: [
      { id: 'sprout', name: 'Sprouts', description: 'Tiny blades emerging', focusCost: 5, visualState: 'grass-sprout' },
      { id: 'patch', name: 'Patch', description: 'A small green patch', focusCost: 10, visualState: 'grass-patch' },
      { id: 'lush', name: 'Lush Grass', description: 'Vibrant and healthy', focusCost: 15, visualState: 'grass-lush' },
    ],
    rarity: 'common',
  },

  // Wildflowers
  {
    id: 'wildflower-yellow',
    name: 'Yellow Wildflowers',
    type: 'plant',
    zone: 'meadow',
    description: 'Cheerful yellow blooms',
    position: { x: 30, y: 55 },
    stages: [
      { id: 'bud', name: 'Buds', description: 'Tiny yellow buds forming', focusCost: 15, visualState: 'flower-bud-yellow' },
      { id: 'bloom', name: 'Blooming', description: 'Flowers opening', focusCost: 20, visualState: 'flower-bloom-yellow' },
      { id: 'flourish', name: 'Flourishing', description: 'A full cluster', focusCost: 25, visualState: 'flower-flourish-yellow' },
    ],
    requirements: {
      nodes: ['grass-patch-1'],
    },
    rarity: 'common',
  },

  {
    id: 'wildflower-purple',
    name: 'Purple Wildflowers',
    type: 'plant',
    zone: 'meadow',
    description: 'Delicate purple petals',
    position: { x: 70, y: 58 },
    stages: [
      { id: 'bud', name: 'Buds', description: 'Purple buds appearing', focusCost: 15, visualState: 'flower-bud-purple' },
      { id: 'bloom', name: 'Blooming', description: 'Gentle purple flowers', focusCost: 20, visualState: 'flower-bloom-purple' },
      { id: 'flourish', name: 'Flourishing', description: 'A purple haven', focusCost: 25, visualState: 'flower-flourish-purple' },
    ],
    requirements: {
      nodes: ['grass-patch-2'],
    },
    rarity: 'common',
  },

  // First tree
  {
    id: 'oak-tree-1',
    name: 'Oak Tree',
    type: 'plant',
    zone: 'meadow',
    description: 'A sturdy oak, growing slowly over time',
    position: { x: 45, y: 40 },
    stages: [
      { id: 'sprout', name: 'Sprout', description: 'A tiny oak sprout', focusCost: 30, visualState: 'oak-sprout' },
      { id: 'sapling', name: 'Sapling', description: 'A young sapling', focusCost: 50, visualState: 'oak-sapling' },
      { id: 'young', name: 'Young Tree', description: 'Growing stronger', focusCost: 75, visualState: 'oak-young' },
      { id: 'mature', name: 'Mature Oak', description: 'A beautiful, full tree', focusCost: 100, visualState: 'oak-mature' },
    ],
    requirements: {
      dedication: 60, // 1 hour of total study
    },
    rarity: 'uncommon',
  },

  // Rocks
  {
    id: 'rock-small-1',
    name: 'Small Rock',
    type: 'environment',
    zone: 'meadow',
    description: 'A smooth stone',
    position: { x: 25, y: 70 },
    stages: [
      { id: 'placed', name: 'Placed', description: 'A small rock appears', focusCost: 20, visualState: 'rock-small' },
    ],
    requirements: {
      dedication: 30,
    },
    rarity: 'common',
  },

  // First structure - bench
  {
    id: 'wooden-bench',
    name: 'Wooden Bench',
    type: 'structure',
    zone: 'meadow',
    description: 'A place to rest and view your progress',
    position: { x: 50, y: 75 },
    stages: [
      { id: 'foundation', name: 'Foundation', description: 'Starting to build', focusCost: 60, visualState: 'bench-foundation' },
      { id: 'built', name: 'Built', description: 'A sturdy bench', focusCost: 80, visualState: 'bench-built' },
      { id: 'decorated', name: 'Decorated', description: 'Carved with care', focusCost: 50, visualState: 'bench-decorated' },
    ],
    requirements: {
      dedication: 120, // 2 hours
      nodes: ['oak-tree-1'],
    },
    rarity: 'uncommon',
  },

  // First creature - squirrel
  {
    id: 'squirrel-brown',
    name: 'Brown Squirrel',
    type: 'creature',
    zone: 'meadow',
    description: 'A playful squirrel who lives in the oak',
    position: { x: 45, y: 45 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A squirrel has found your grove', focusCost: 100, visualState: 'squirrel-brown' },
    ],
    requirements: {
      dedication: 180, // 3 hours
      nodes: ['oak-tree-1'],
    },
    rarity: 'rare',
  },

  // === FOREST ZONE ===

  {
    id: 'pine-tree-1',
    name: 'Pine Tree',
    type: 'plant',
    zone: 'forest',
    description: 'An evergreen sentinel',
    position: { x: 15, y: 35 },
    stages: [
      { id: 'sprout', name: 'Sprout', description: 'A pine seedling', focusCost: 40, visualState: 'pine-sprout' },
      { id: 'sapling', name: 'Sapling', description: 'Young pine', focusCost: 60, visualState: 'pine-sapling' },
      { id: 'mature', name: 'Mature Pine', description: 'Tall and green', focusCost: 90, visualState: 'pine-mature' },
    ],
    requirements: {
      dedication: 300, // 5 hours
      zone: 'forest',
    },
    rarity: 'uncommon',
  },

  {
    id: 'mushroom-cluster',
    name: 'Mushroom Cluster',
    type: 'plant',
    zone: 'forest',
    description: 'Mysterious fungi',
    position: { x: 35, y: 65 },
    stages: [
      { id: 'spores', name: 'Spores', description: 'Beginning to grow', focusCost: 25, visualState: 'mushroom-spores' },
      { id: 'cluster', name: 'Cluster', description: 'A family of mushrooms', focusCost: 35, visualState: 'mushroom-cluster' },
    ],
    requirements: {
      zone: 'forest',
      nodes: ['pine-tree-1'],
    },
    rarity: 'common',
  },

  {
    id: 'fox-red',
    name: 'Red Fox',
    type: 'creature',
    zone: 'forest',
    description: 'A curious fox exploring the woods',
    position: { x: 25, y: 50 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A fox has arrived', focusCost: 150, visualState: 'fox-red' },
    ],
    requirements: {
      dedication: 600, // 10 hours
      zone: 'forest',
      nodes: ['pine-tree-1'],
    },
    rarity: 'rare',
  },

  // === RIVERBANK ZONE ===

  {
    id: 'stream',
    name: 'Gentle Stream',
    type: 'environment',
    zone: 'riverbank',
    description: 'Water flows through your grove',
    position: { x: 80, y: 50 },
    stages: [
      { id: 'trickle', name: 'Trickle', description: 'Water begins to flow', focusCost: 80, visualState: 'stream-trickle' },
      { id: 'flowing', name: 'Flowing', description: 'A steady stream', focusCost: 100, visualState: 'stream-flowing' },
      { id: 'vibrant', name: 'Vibrant', description: 'Clear and lively', focusCost: 80, visualState: 'stream-vibrant' },
    ],
    requirements: {
      dedication: 900, // 15 hours
      zone: 'riverbank',
    },
    rarity: 'uncommon',
  },

  {
    id: 'water-lily',
    name: 'Water Lily',
    type: 'plant',
    zone: 'riverbank',
    description: 'Floating serenity',
    position: { x: 82, y: 55 },
    stages: [
      { id: 'bud', name: 'Bud', description: 'A lily bud forms', focusCost: 45, visualState: 'lily-bud' },
      { id: 'bloom', name: 'Bloom', description: 'White petals open', focusCost: 55, visualState: 'lily-bloom' },
    ],
    requirements: {
      zone: 'riverbank',
      nodes: ['stream'],
    },
    rarity: 'uncommon',
  },

  {
    id: 'bird-blue',
    name: 'Blue Bird',
    type: 'creature',
    zone: 'riverbank',
    description: 'A songbird near the water',
    position: { x: 75, y: 40 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A bird joins your grove', focusCost: 120, visualState: 'bird-blue' },
    ],
    requirements: {
      dedication: 1200, // 20 hours
      zone: 'riverbank',
      nodes: ['stream'],
    },
    rarity: 'rare',
  },

  // === SPIRIT GROVE (endgame zone) ===

  {
    id: 'spirit-cat',
    name: 'Spirit Cat',
    type: 'creature',
    zone: 'spirit-grove',
    description: 'A mystical guardian of the grove',
    position: { x: 50, y: 30 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A spirit has blessed your grove', focusCost: 300, visualState: 'spirit-cat' },
    ],
    requirements: {
      dedication: 3600, // 60 hours
      zone: 'spirit-grove',
    },
    rarity: 'legendary',
  },

  // Additional creatures for variety
  {
    id: 'rabbit-white',
    name: 'White Rabbit',
    type: 'creature',
    zone: 'meadow',
    description: 'A gentle rabbit hopping through the grass',
    position: { x: 75, y: 60 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A rabbit joins your grove', focusCost: 120, visualState: 'rabbit-white' },
    ],
    requirements: {
      dedication: 240, // 4 hours
      nodes: ['wildflower-purple'],
    },
    rarity: 'uncommon',
  },

  {
    id: 'butterfly-monarch',
    name: 'Monarch Butterfly',
    type: 'creature',
    zone: 'meadow',
    description: 'A beautiful butterfly fluttering by',
    position: { x: 55, y: 45 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A butterfly visits your flowers', focusCost: 80, visualState: 'butterfly-monarch' },
    ],
    requirements: {
      dedication: 360, // 6 hours
      nodes: ['wildflower-yellow', 'wildflower-purple'],
    },
    rarity: 'rare',
  },

  {
    id: 'deer-gentle',
    name: 'Gentle Deer',
    type: 'creature',
    zone: 'forest',
    description: 'A graceful deer in the forest',
    position: { x: 60, y: 40 },
    stages: [
      { id: 'appears', name: 'Appears', description: 'A deer wanders into view', focusCost: 200, visualState: 'deer-gentle' },
    ],
    requirements: {
      dedication: 720, // 12 hours
      zone: 'forest',
      nodes: ['pine-tree-1', 'mushroom-cluster'],
    },
    rarity: 'rare',
  },

  // Additional structures
  {
    id: 'stone-fountain',
    name: 'Stone Fountain',
    type: 'structure',
    zone: 'riverbank',
    description: 'A peaceful fountain by the water',
    position: { x: 85, y: 45 },
    stages: [
      { id: 'foundation', name: 'Foundation', description: 'Stone foundation laid', focusCost: 120, visualState: 'fountain-foundation' },
      { id: 'built', name: 'Built', description: 'Water begins to flow', focusCost: 150, visualState: 'fountain-built' },
      { id: 'flowing', name: 'Flowing', description: 'A beautiful fountain', focusCost: 100, visualState: 'fountain-flowing' },
    ],
    requirements: {
      dedication: 1080, // 18 hours
      zone: 'riverbank',
      nodes: ['stream'],
    },
    rarity: 'rare',
  },

  {
    id: 'meditation-stone',
    name: 'Meditation Stone',
    type: 'structure',
    zone: 'spirit-grove',
    description: 'A sacred stone for contemplation',
    position: { x: 50, y: 30 },
    stages: [
      { id: 'placed', name: 'Placed', description: 'A smooth stone appears', focusCost: 300, visualState: 'stone-meditation' },
      { id: 'carved', name: 'Carved', description: 'Ancient symbols carved', focusCost: 200, visualState: 'stone-carved' },
      { id: 'glowing', name: 'Glowing', description: 'The stone glows with inner light', focusCost: 250, visualState: 'stone-glowing' },
    ],
    requirements: {
      dedication: 1800, // 30 hours
      zone: 'spirit-grove',
    },
    rarity: 'legendary',
  },
];

export const getNodeById = (id: string): NodeDefinition | undefined => {
  return nodeDefinitions.find(node => node.id === id);
};

export const getNodesByZone = (zone: string): NodeDefinition[] => {
  return nodeDefinitions.filter(node => node.zone === zone);
};

export const getNodesByType = (type: string): NodeDefinition[] => {
  return nodeDefinitions.filter(node => node.type === type);
};
