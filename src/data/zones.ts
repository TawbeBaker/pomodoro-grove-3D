import type { Zone, ZoneType } from '../types';

// Zone definitions with unlock requirements
export const initialZones: Record<ZoneType, Omit<Zone, 'unlocked' | 'unlockedAt'>> = {
  meadow: {
    id: 'meadow',
    name: 'The Meadow',
    description: 'Where your grove begins. A peaceful meadow waiting to bloom.',
    dedicationRequired: 0, // Always unlocked
  },
  forest: {
    id: 'forest',
    name: 'The Forest',
    description: 'Deep woods where evergreens grow and creatures roam.',
    dedicationRequired: 300, // 5 hours
  },
  riverbank: {
    id: 'riverbank',
    name: 'The Riverbank',
    description: 'Water flows here, bringing life and tranquility.',
    dedicationRequired: 900, // 15 hours
  },
  hilltop: {
    id: 'hilltop',
    name: 'The Hilltop',
    description: 'A high place where you can see the whole grove.',
    dedicationRequired: 1800, // 30 hours
  },
  'spirit-grove': {
    id: 'spirit-grove',
    name: 'The Spirit Grove',
    description: 'A mystical place where magic dwells. Only the most dedicated find it.',
    dedicationRequired: 3600, // 60 hours
  },
};

export const createInitialZones = (): Record<ZoneType, Zone> => {
  const zones: Partial<Record<ZoneType, Zone>> = {};

  Object.entries(initialZones).forEach(([key, zone]) => {
    zones[key as ZoneType] = {
      ...zone,
      unlocked: zone.dedicationRequired === 0,
      unlockedAt: zone.dedicationRequired === 0 ? Date.now() : undefined,
    };
  });

  return zones as Record<ZoneType, Zone>;
};
