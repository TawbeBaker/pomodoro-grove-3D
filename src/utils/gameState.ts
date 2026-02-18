import type { GameState, StudySession, NodeInstance, ZoneType } from '../types';
import { createInitialZones } from '../data/zones';
import { getUnlockableLore } from '../data/lore';

const STORAGE_KEY = 'focus-grove-save';

// Focus earning rate: 1 focus per minute of study
const FOCUS_PER_MINUTE = 1;

export const createNewGameState = (): GameState => {
  return {
    playerStats: {
      totalDedication: 0,
      totalFocus: 0,
      totalFocusEarned: 0,
      totalSessions: 0,
      longestSession: 0,
      currentStreak: 0,
    },
    zones: createInitialZones(),
    nodes: {},
    creatures: [],
    currentSession: null,
    loreUnlocked: [],
    createdAt: Date.now(),
    lastPlayedAt: Date.now(),
  };
};

export const loadGameState = (): GameState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const state = JSON.parse(saved) as GameState;
      state.lastPlayedAt = Date.now();
      return state;
    }
  } catch (error) {
    console.error('Failed to load game state:', error);
  }
  return createNewGameState();
};

export const saveGameState = (state: GameState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const startStudySession = (state: GameState): GameState => {
  const session: StudySession = {
    id: `session-${Date.now()}`,
    startTime: Date.now(),
    duration: 0,
    focusEarned: 0,
    active: true,
  };

  return {
    ...state,
    currentSession: session,
  };
};

export const updateStudySession = (state: GameState): GameState => {
  if (!state.currentSession || !state.currentSession.active) {
    return state;
  }

  const now = Date.now();
  const elapsedMs = now - state.currentSession.startTime;
  const elapsedSeconds = Math.floor(elapsedMs / 1000);
  const elapsedMinutes = elapsedSeconds / 60;
  const focusEarned = Math.floor(elapsedMinutes * FOCUS_PER_MINUTE);

  return {
    ...state,
    currentSession: {
      ...state.currentSession,
      duration: elapsedSeconds,
      focusEarned,
    },
  };
};

export const endStudySession = (state: GameState): GameState => {
  if (!state.currentSession || !state.currentSession.active) {
    return state;
  }

  const session = state.currentSession;
  const now = Date.now();
  const finalDuration = Math.floor((now - session.startTime) / 1000);
  const finalMinutes = finalDuration / 60;
  const finalFocus = Math.floor(finalMinutes * FOCUS_PER_MINUTE);

  const newTotalDedication = state.playerStats.totalDedication + finalDuration;
  const newTotalFocus = state.playerStats.totalFocus + finalFocus;
  const newTotalFocusEarned = state.playerStats.totalFocusEarned + finalFocus;

  // Check for new zone unlocks
  const updatedZones = { ...state.zones };
  const dedicationMinutes = newTotalDedication / 60;

  Object.keys(updatedZones).forEach((zoneKey) => {
    const zone = updatedZones[zoneKey as ZoneType];
    if (!zone.unlocked && dedicationMinutes >= zone.dedicationRequired) {
      updatedZones[zoneKey as ZoneType] = {
        ...zone,
        unlocked: true,
        unlockedAt: now,
      };
    }
  });

  // Check for new lore unlocks
  const newLore = getUnlockableLore(dedicationMinutes, state.loreUnlocked);
  const newLoreIds = newLore.map(l => l.id);

  return {
    ...state,
    playerStats: {
      ...state.playerStats,
      totalDedication: newTotalDedication,
      totalFocus: newTotalFocus,
      totalFocusEarned: newTotalFocusEarned,
      totalSessions: state.playerStats.totalSessions + 1,
      longestSession: Math.max(state.playerStats.longestSession, finalDuration),
    },
    zones: updatedZones,
    currentSession: {
      ...session,
      endTime: now,
      duration: finalDuration,
      focusEarned: finalFocus,
      active: false,
    },
    loreUnlocked: [...state.loreUnlocked, ...newLoreIds],
    lastPlayedAt: now,
  };
};

export const growNode = (
  state: GameState,
  nodeDefinitionId: string,
  stageIndex: number = 0
): GameState => {
  const existingNode = state.nodes[nodeDefinitionId];

  if (existingNode) {
    // Growing to next stage
    return {
      ...state,
      nodes: {
        ...state.nodes,
        [nodeDefinitionId]: {
          ...existingNode,
          currentStage: stageIndex,
          lastGrowthAt: Date.now(),
        },
      },
    };
  } else {
    // Creating new node
    const newNode: NodeInstance = {
      definitionId: nodeDefinitionId,
      currentStage: stageIndex,
      unlockedAt: Date.now(),
      lastGrowthAt: Date.now(),
    };

    return {
      ...state,
      nodes: {
        ...state.nodes,
        [nodeDefinitionId]: newNode,
      },
    };
  }
};

export const spendFocus = (state: GameState, amount: number): GameState => {
  return {
    ...state,
    playerStats: {
      ...state.playerStats,
      totalFocus: Math.max(0, state.playerStats.totalFocus - amount),
    },
  };
};

export const canAffordNode = (state: GameState, focusCost: number): boolean => {
  return state.playerStats.totalFocus >= focusCost;
};

export const meetsRequirements = (
  state: GameState,
  requirements?: {
    dedication?: number;
    nodes?: string[];
    zone?: ZoneType;
  }
): boolean => {
  if (!requirements) return true;

  const dedicationMinutes = state.playerStats.totalDedication / 60;

  if (requirements.dedication && dedicationMinutes < requirements.dedication) {
    return false;
  }

  if (requirements.nodes) {
    for (const nodeId of requirements.nodes) {
      if (!state.nodes[nodeId]) {
        return false;
      }
    }
  }

  if (requirements.zone && !state.zones[requirements.zone].unlocked) {
    return false;
  }

  return true;
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
};

export const formatDedication = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
};