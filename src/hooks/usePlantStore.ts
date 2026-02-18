import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PlantInstance, GardenState } from '../types/plant';
import { PLANT_CATALOG } from '../types/plant';

interface PlantStore extends GardenState {
  // Actions
  addPlant: (typeId: string, position: [number, number, number]) => void;
  removePlant: (id: string) => void;
  updatePlantPosition: (id: string, position: [number, number, number]) => void;
  growPlant: (id: string, experienceGained: number) => void;
  unlockPlantType: (typeId: string) => void;
  addFocusPoints: (points: number) => void;
  spendFocusPoints: (points: number) => boolean;
  
  // Helpers
  canAffordPlant: (typeId: string) => boolean;
  isPlantUnlocked: (typeId: string) => boolean;
  getAvailablePlants: () => typeof PLANT_CATALOG;
}

export const usePlantStore = create<PlantStore>()(
  persist(
    (set, get) => ({
      // Initial state
      plants: [],
      focusPoints: 50, // Starting points
      unlockedPlantTypes: ['monstera', 'pothos'], // Start with 2 unlocked
      totalPlantsPlaced: 0,
      gardenLevel: 1,

      // Add a new plant to the garden
      addPlant: (typeId: string, position: [number, number, number]) => {
        const plantType = PLANT_CATALOG.find(p => p.id === typeId);
        if (!plantType) return;

        const state = get();
        
        // Check if player can afford and has unlocked the plant
        if (!state.canAffordPlant(typeId) || !state.isPlantUnlocked(typeId)) {
          return;
        }
        
        // Keep inside circular boundary
        const distanceFromCenter = Math.sqrt(position[0] * position[0] + position[2] * position[2]);
        if (distanceFromCenter > 11) return;

        // Check for collisions with existing plants
        const minDistance = 1.5;
        const hasCollision = state.plants.some(plant => {
          const dx = plant.position[0] - position[0];
          const dz = plant.position[2] - position[2];
          const distance = Math.sqrt(dx * dx + dz * dz);
          return distance < minDistance;
        });
        
        if (hasCollision) return;

        // Create new plant instance
        const newPlant: PlantInstance = {
          id: `plant_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          typeId,
          position: [position[0], 0, position[2]],
          rotation: [0, Math.random() * Math.PI * 2, 0], // Random Y rotation
          scale: plantType.baseScale,
          size: 'small',
          growthProgress: 0,
          placedAt: Date.now(),
          experience: 0,
        };

        set({
          plants: [...state.plants, newPlant],
          focusPoints: state.focusPoints - plantType.cost,
          totalPlantsPlaced: state.totalPlantsPlaced + 1,
        });
      },

      // Remove a plant from the garden
      removePlant: (id: string) => {
        set(state => {
          const plant = state.plants.find(p => p.id === id);
          if (!plant) return state;
          const type = PLANT_CATALOG.find(t => t.id === plant.typeId);
          const refund = type ? type.cost : 0;
          return {
            plants: state.plants.filter(p => p.id !== id),
            focusPoints: state.focusPoints + refund,
          };
        });
      },

      // Update plant position (for drag & drop)
      updatePlantPosition: (id: string, position: [number, number, number]) => {
        set(state => {
          const distance = Math.sqrt(position[0] * position[0] + position[2] * position[2]);
          if (distance > 11) return state; // Outside circular bounds

          const minDistance = 1.5;
          const hasCollision = state.plants.some(p => {
            if (p.id === id) return false;
            const dx = p.position[0] - position[0];
            const dz = p.position[2] - position[2];
            const d = Math.sqrt(dx * dx + dz * dz);
            return d < minDistance;
          });

          if (hasCollision) return state;

          return {
            plants: state.plants.map(p =>
              p.id === id ? { ...p, position: [position[0], 0, position[2]] } : p
            ),
          };
        });
      },

      // Grow a plant based on experience gained
      growPlant: (id: string, experienceGained: number) => {
        set(state => {
          const plants = state.plants.map(plant => {
            if (plant.id !== id) return plant;

            const newExperience = plant.experience + experienceGained;
            let newSize = plant.size;
            let newGrowthProgress = plant.growthProgress + (experienceGained / 5); // 5 exp = 1% growth

            // Check if plant should grow to next size
            if (plant.size === 'small' && newGrowthProgress >= 100) {
              newSize = 'medium';
              newGrowthProgress = 0;
            } else if (plant.size === 'medium' && newGrowthProgress >= 100) {
              newSize = 'large';
              newGrowthProgress = 100; // Max growth
            }

            // Cap growth progress
            if (newGrowthProgress > 100) newGrowthProgress = 100;

            return {
              ...plant,
              experience: newExperience,
              size: newSize,
              growthProgress: newGrowthProgress,
            };
          });

          return { plants };
        });
      },

      // Unlock a new plant type
      unlockPlantType: (typeId: string) => {
        set(state => {
          if (state.unlockedPlantTypes.includes(typeId)) return state;
          return {
            unlockedPlantTypes: [...state.unlockedPlantTypes, typeId],
          };
        });
      },

      // Add focus points (earned from Pomodoro sessions)
      addFocusPoints: (points: number) => {
        set(state => ({
          focusPoints: state.focusPoints + points,
        }));
      },

      // Spend focus points
      spendFocusPoints: (points: number) => {
        const state = get();
        if (state.focusPoints < points) return false;
        
        set({ focusPoints: state.focusPoints - points });
        return true;
      },

      // Check if player can afford a plant
      canAffordPlant: (typeId: string) => {
        const plantType = PLANT_CATALOG.find(p => p.id === typeId);
        if (!plantType) return false;
        
        const state = get();
        return state.focusPoints >= plantType.cost;
      },

      // Check if plant is unlocked
      isPlantUnlocked: (typeId: string) => {
        const state = get();
        return state.unlockedPlantTypes.includes(typeId);
      },

      // Get all plants available to the player
      getAvailablePlants: () => {
        const state = get();
        return PLANT_CATALOG.filter(plant => 
          state.isPlantUnlocked(plant.id)
        );
      },
    }),
    {
      name: 'focus-grove-plants',
      version: 1,
    }
  )
);

// Hook to grow all plants after a Pomodoro session
export const useGrowAllPlants = () => {
  const { plants, growPlant } = usePlantStore();
  
  return (experiencePerPlant: number = 10) => {
    plants.forEach(plant => {
      growPlant(plant.id, experiencePerPlant);
    });
  };
};

// Hook to unlock plants based on dedication time
export const useUnlockPlantsFromDedication = () => {
  const { unlockPlantType, isPlantUnlocked } = usePlantStore();
  
  return (totalDedicationMinutes: number) => {
    PLANT_CATALOG.forEach(plant => {
      if (!isPlantUnlocked(plant.id) && totalDedicationMinutes >= plant.requiresDedication) {
        unlockPlantType(plant.id);
      }
    });
  };
};
