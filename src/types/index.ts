// Core game types for Focus Grove

export type NodeType = 'plant' | 'creature' | 'structure' | 'environment' | 'lore';

export type ZoneType = 'meadow' | 'forest' | 'riverbank' | 'hilltop' | 'spirit-grove';

export interface GrowthStage {
  id: string;
  name: string;
  description: string;
  focusCost: number;
  visualState: string; // CSS class or sprite identifier
}

export interface NodeDefinition {
  id: string;
  name: string;
  type: NodeType;
  zone: ZoneType;
  description: string;
  stages: GrowthStage[];
  requirements?: {
    dedication?: number; // Total lifetime study minutes required
    nodes?: string[]; // Other node IDs that must exist
    zone?: ZoneType; // Zone must be unlocked
  };
  position: { x: number; y: number }; // Position in the grove (0-100% scale)
  rarity?: 'common' | 'uncommon' | 'rare' | 'legendary';
}

export interface NodeInstance {
  definitionId: string;
  currentStage: number; // Index in stages array
  unlockedAt: number; // Timestamp
  lastGrowthAt: number; // Timestamp
}

export interface Creature {
  id: string;
  name: string;
  type: string; // squirrel, bird, fox, etc.
  nodeId: string; // References NodeDefinition
  position: { x: number; y: number };
  state: 'idle' | 'walking' | 'sleeping' | 'playing';
  direction: 'left' | 'right';
}

export interface Zone {
  id: ZoneType;
  name: string;
  description: string;
  dedicationRequired: number; // Minutes of total study time needed
  unlocked: boolean;
  unlockedAt?: number;
}

export interface StudySession {
  id: string;
  startTime: number;
  endTime?: number;
  duration: number; // In seconds
  focusEarned: number;
  active: boolean;
}

export interface PlayerStats {
  totalDedication: number; // Total lifetime study seconds
  totalFocus: number; // Current spendable focus
  totalFocusEarned: number; // All-time focus earned
  totalSessions: number;
  longestSession: number; // In seconds
  currentStreak: number; // Days (optional, not punishing)
  lastSessionDate?: number;
}

export interface GameState {
  playerStats: PlayerStats;
  zones: Record<ZoneType, Zone>;
  nodes: Record<string, NodeInstance>;
  creatures: Creature[];
  currentSession: StudySession | null;
  loreUnlocked: string[]; // IDs of unlocked lore fragments
  createdAt: number;
  lastPlayedAt: number;
}

export interface LoreFragment {
  id: string;
  title: string;
  content: string;
  dedicationRequired: number;
  zone?: ZoneType;
}

export interface RareEvent {
  id: string;
  name: string;
  description: string;
  duration: number; // How long the event lasts in ms
  probability: number; // 0-1, chance per minute of study
  visual: string; // CSS class or animation identifier
}
