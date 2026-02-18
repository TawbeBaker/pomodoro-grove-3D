// Asset configuration for easy customization and importing
export interface AssetConfig {
  sprites: Record<string, string>; // visualState -> asset path (for 2D fallback)
  models: Record<string, string>; // visualState -> 3D model path (.gltf/.glb)
  sounds: Record<string, string>; // sound event -> audio path
  animations: Record<string, AnimationConfig>;
}

export interface AnimationConfig {
  frames: string[];
  duration: number; // ms per frame
  loop: boolean;
}

// Default emoji-based assets (current system)
export const defaultAssets: AssetConfig = {
  sprites: {
    // Environment
    'grass-sprout': '🌱',
    'grass-patch': '🌿',
    'grass-lush': '🌿',
    'rock-small': '🪨',
    'rock-medium': '🪨',
    'rock-large': '🪨',
    'stream-flowing': '〰️',
    'stream-calm': '〰️',

    // Plants
    'oak-sprout': '🌱',
    'oak-sapling': '🌿',
    'oak-young': '🌳',
    'oak-mature': '🌳',
    'pine-sprout': '🌱',
    'pine-sapling': '🌲',
    'pine-mature': '🌲',
    'flower-bud-yellow': '🌱',
    'flower-bloom-yellow': '🌼',
    'flower-flourish-yellow': '🌼',
    'flower-bud-purple': '🌱',
    'flower-bloom-purple': '🌸',
    'flower-flourish-purple': '🌸',
    'mushroom-small': '🍄',
    'mushroom-medium': '🍄',
    'mushroom-large': '🍄',
    'lily-bud': '🌱',
    'lily-bloom': '🪷',
    'lily-flourish': '🪷',

    // Structures
    'bench-wooden': '🪑',
    'bench-stone': '🪑',
    'fountain-small': '⛲',
    'fountain-large': '⛲',
    'statue-small': '🗿',
    'statue-large': '🗿',

    // Creatures
    'squirrel-idle': '🐿️',
    'squirrel-walking': '🐿️',
    'fox-idle': '🦊',
    'fox-walking': '🦊',
    'bird-idle': '🐦',
    'bird-flying': '🐦',
    'rabbit-idle': '🐰',
    'rabbit-hopping': '🐰',
    'deer-idle': '🦌',
    'deer-walking': '🦌',
    'butterfly-idle': '🦋',
    'butterfly-flying': '🦋',
    'spirit-cat-idle': '✨🐱✨',
    'spirit-cat-floating': '✨🐱✨',
  },
  models: {
    // Environment
    'grass-sprout': '/assets/models/gltf/monstera_plant_small.gltf',
    'grass-patch': '/assets/models/gltf/pothos_plant_medium.gltf',
    'grass-lush': '/assets/models/gltf/sansevieria_plant_large.gltf',
    'rock-small': '/assets/models/gltf/pot_A_small.gltf',
    'rock-medium': '/assets/models/gltf/pot_B_medium.gltf',
    'rock-large': '/assets/models/gltf/pot_C_large.gltf',

    // Plants - using various plant models
    'oak-sprout': '/assets/models/gltf/monstera_plant_small.gltf',
    'oak-sapling': '/assets/models/gltf/monstera_plant_medium.gltf',
    'oak-young': '/assets/models/gltf/monstera_plant_large.gltf',
    'oak-mature': '/assets/models/gltf/monstera_plant_large_potted.gltf',
    'pine-sprout': '/assets/models/gltf/pothos_plant_small.gltf',
    'pine-sapling': '/assets/models/gltf/pothos_plant_medium.gltf',
    'pine-mature': '/assets/models/gltf/pothos_plant_large.gltf',
    'flower-bud-yellow': '/assets/models/gltf/monstera_leaf_small_A.gltf',
    'flower-bloom-yellow': '/assets/models/gltf/monstera_leaf_medium_A.gltf',
    'flower-flourish-yellow': '/assets/models/gltf/monstera_leaf_large_A.gltf',
    'flower-bud-purple': '/assets/models/gltf/pothos_vine_small_A.gltf',
    'flower-bloom-purple': '/assets/models/gltf/pothos_vine_medium_A.gltf',
    'flower-flourish-purple': '/assets/models/gltf/pothos_vine_large_A.gltf',
    'mushroom-small': '/assets/models/gltf/cactus_A.gltf',
    'mushroom-medium': '/assets/models/gltf/cactus_B.gltf',
    'mushroom-large': '/assets/models/gltf/cactus_C.gltf',
    'lily-bud': '/assets/models/gltf/sansevieria_leaf_small_A.gltf',
    'lily-bloom': '/assets/models/gltf/sansevieria_leaf_medium_A.gltf',
    'lily-flourish': '/assets/models/gltf/sansevieria_leaf_large_A.gltf',

    // Structures
    'bench-wooden': '/assets/models/gltf/pot_A_large.gltf',
    'bench-stone': '/assets/models/gltf/pot_B_large.gltf',
    'fountain-small': '/assets/models/gltf/pot_C_small.gltf',
    'fountain-large': '/assets/models/gltf/pot_D_large.gltf',
    'statue-small': '/assets/models/gltf/cacti_plant_pot_small.gltf',
    'statue-large': '/assets/models/gltf/cacti_plant_pot_large.gltf',

    // Creatures - using various plant elements as placeholders
    'squirrel-idle': '/assets/models/gltf/monstera_leaf_small_B.gltf',
    'squirrel-walking': '/assets/models/gltf/monstera_leaf_small_C.gltf',
    'fox-idle': '/assets/models/gltf/pothos_vine_small_B.gltf',
    'fox-walking': '/assets/models/gltf/pothos_vine_small_C.gltf',
    'bird-idle': '/assets/models/gltf/sansevieria_leaf_small_B.gltf',
    'bird-flying': '/assets/models/gltf/sansevieria_leaf_small_C.gltf',
    'rabbit-idle': '/assets/models/gltf/cactus_D.gltf',
    'rabbit-hopping': '/assets/models/gltf/cactus_C.gltf',
    'deer-idle': '/assets/models/gltf/monstera_leaf_large_B.gltf',
    'deer-walking': '/assets/models/gltf/monstera_leaf_large_C.gltf',
    'butterfly-idle': '/assets/models/gltf/pothos_vine_small_D.gltf',
    'butterfly-flying': '/assets/models/gltf/pothos_vine_medium_B.gltf',
    'spirit-cat-idle': '/assets/models/gltf/monstera_leaf_large_D.gltf',
    'spirit-cat-floating': '/assets/models/gltf/pothos_vine_large_B.gltf',
  },
  sounds: {
    'study-start': '',
    'study-end': '',
    'node-grow': '',
    'zone-unlock': '',
    'achievement': '',
    'ambient-day': '',
    'ambient-night': '',
  },
  animations: {
    'studying-particles': {
      frames: ['✨', '⭐', '🌟'],
      duration: 500,
      loop: true,
    },
    'creature-walking': {
      frames: ['🐾', '👣'],
      duration: 300,
      loop: true,
    },
  },
};

// Asset loading utilities
export class AssetManager {
  private static instance: AssetManager;
  private assets: AssetConfig = defaultAssets;
  private loadedImages: Map<string, HTMLImageElement> = new Map();
  private loadedAudio: Map<string, HTMLAudioElement> = new Map();

  private constructor() {}

  static getInstance(): AssetManager {
    if (!AssetManager.instance) {
      AssetManager.instance = new AssetManager();
    }
    return AssetManager.instance;
  }

  // Load custom assets configuration
  async loadAssets(config: Partial<AssetConfig>): Promise<void> {
    this.assets = { ...defaultAssets, ...config };

    // Preload images if they exist
    for (const [key, path] of Object.entries(this.assets.sprites)) {
      if (path.startsWith('http') || path.startsWith('./') || path.startsWith('/')) {
        await this.loadImage(key, path);
      }
    }

    // Preload audio if they exist
    for (const [key, path] of Object.entries(this.assets.sounds)) {
      if (path) {
        await this.loadAudio(key, path);
      }
    }
  }

  private async loadImage(key: string, path: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.loadedImages.set(key, img);
        resolve();
      };
      img.onerror = reject;
      img.src = path;
    });
  }

  private async loadAudio(key: string, path: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const audio = new Audio();
      audio.oncanplaythrough = () => {
        this.loadedAudio.set(key, audio);
        resolve();
      };
      audio.onerror = reject;
      audio.src = path;
    });
  }

  getSprite(visualState: string): string | HTMLImageElement {
    const image = this.loadedImages.get(visualState);
    if (image) return image;

    return this.assets.sprites[visualState] || '❓';
  }

  getModel(visualState: string): string {
    return this.assets.models[visualState] || this.assets.sprites[visualState] || '❓';
  }

  playSound(soundKey: string): void {
    const audio = this.loadedAudio.get(soundKey);
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {
        // Ignore autoplay errors
      });
    }
  }

  getAnimation(animationKey: string): AnimationConfig | undefined {
    return this.assets.animations[animationKey];
  }
}

export const assetManager = AssetManager.getInstance();