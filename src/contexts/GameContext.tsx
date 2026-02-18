import React, { createContext, useState, useEffect, useCallback, useRef } from 'react';
import type { GameState, NodeDefinition } from '../types';
import { assetManager } from '../utils/assets';
import { achievementManager } from '../utils/achievements';
import { useNotifications } from './useNotifications';
import {
  loadGameState,
  startStudySession,
  endStudySession,
  updateStudySession,
  growNode,
  spendFocus,
  canAffordNode,
  meetsRequirements,
} from '../utils/gameState';

interface GameContextType {
  gameState: GameState;
  startSession: () => void;
  endSession: () => void;
  attemptGrowNode: (nodeDefinitionId: string, stageIndex: number, focusCost: number) => boolean;
  canGrowNode: (nodeDefinitionId: string, focusCost: number, requirements?: NodeDefinition['requirements']) => boolean;
  addFocus: (amount: number) => void;
  addDedication: (minutes: number) => void;
  unlockAllZones: () => void;
  resetProgress: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(() => loadGameState());
  const sessionIntervalRef = useRef<number | null>(null);
  const { showNotification } = useNotifications();

  // Check for zone unlocks and achievements
  useEffect(() => {
    const zones = Object.values(gameState.zones);
    zones.forEach((zone) => {
      if (!zone.unlocked && gameState.playerStats.totalDedication >= zone.dedicationRequired) {
        // Unlock the zone
        setGameState((prevState) => ({
          ...prevState,
          zones: {
            ...prevState.zones,
            [zone.id]: {
              ...zone,
              unlocked: true,
              unlockedAt: Date.now(),
            },
          },
        }));
        assetManager.playSound('zone-unlock');
        showNotification(`New zone unlocked: ${zone.name}!`, 'unlock');
      }
    });

    // Check for achievements
    const newAchievements = achievementManager.checkAchievements(gameState);
    newAchievements.forEach((achievement) => {
      showNotification(`Achievement unlocked: ${achievement.name}!`, 'unlock');
      if (achievement.reward?.focus) {
        setGameState((prevState) => ({
          ...prevState,
          playerStats: {
            ...prevState.playerStats,
            totalFocus: prevState.playerStats.totalFocus + achievement.reward!.focus!,
            totalFocusEarned: prevState.playerStats.totalFocusEarned + achievement.reward!.focus!,
          },
        }));
      }
    });
  }, [gameState, showNotification]);

  // Update session every second when active
  useEffect(() => {
    if (gameState.currentSession?.active) {
      const interval = window.setInterval(() => {
        setGameState((prevState) => updateStudySession(prevState));
      }, 1000);
      sessionIntervalRef.current = interval;

      return () => {
        if (interval) clearInterval(interval);
        sessionIntervalRef.current = null;
      };
    } else {
      if (sessionIntervalRef.current) {
        clearInterval(sessionIntervalRef.current);
        sessionIntervalRef.current = null;
      }
    }
  }, [gameState.currentSession?.active]);

  const startSession = useCallback(() => {
    setGameState((prevState) => startStudySession(prevState));
    assetManager.playSound('study-start');
    showNotification('Study session started! Your grove is growing.', 'success');
  }, [showNotification]);

  const endSession = useCallback(() => {
    setGameState((prevState) => endStudySession(prevState));
    assetManager.playSound('study-end');
    showNotification('Study session completed! Focus earned.', 'success');
  }, [showNotification]);

  const attemptGrowNode = useCallback(
    (nodeDefinitionId: string, stageIndex: number, focusCost: number): boolean => {
      if (gameState.playerStats.totalFocus < focusCost) {
        showNotification('Not enough Focus to grow this!', 'info');
        return false;
      }

      setGameState((prevState) => {
        const updated = growNode(prevState, nodeDefinitionId, stageIndex);
        return spendFocus(updated, focusCost);
      });

      assetManager.playSound('node-grow');
      showNotification('Your grove grows stronger!', 'success');
      return true;
    },
    [gameState.playerStats.totalFocus, showNotification]
  );

  const canGrowNode = useCallback(
    (_nodeDefinitionId: string, focusCost: number, requirements?: NodeDefinition['requirements']): boolean => {
      return (
        canAffordNode(gameState, focusCost) &&
        meetsRequirements(gameState, requirements)
      );
    },
    [gameState]
  );

  const addFocus = useCallback((amount: number) => {
    setGameState((prevState) => ({
      ...prevState,
      playerStats: {
        ...prevState.playerStats,
        totalFocus: prevState.playerStats.totalFocus + amount,
        totalFocusEarned: prevState.playerStats.totalFocusEarned + amount,
      },
    }));
  }, []);

  const addDedication = useCallback((minutes: number) => {
    const seconds = minutes * 60;
    setGameState((prevState) => {
      const newDedication = prevState.playerStats.totalDedication + seconds;
      const dedicationMinutes = newDedication / 60;
      const updatedZones = { ...prevState.zones };

      Object.keys(updatedZones).forEach((zoneKey) => {
        const zone = updatedZones[zoneKey as keyof typeof updatedZones];
        if (!zone.unlocked && dedicationMinutes >= zone.dedicationRequired) {
          updatedZones[zoneKey as keyof typeof updatedZones] = {
            ...zone,
            unlocked: true,
            unlockedAt: Date.now(),
          };
        }
      });

      return {
        ...prevState,
        playerStats: {
          ...prevState.playerStats,
          totalDedication: newDedication,
        },
        zones: updatedZones,
      };
    });
  }, []);

  const unlockAllZones = useCallback(() => {
    setGameState((prevState) => {
      const updatedZones = { ...prevState.zones };
      Object.keys(updatedZones).forEach((zoneKey) => {
        updatedZones[zoneKey as keyof typeof updatedZones] = {
          ...updatedZones[zoneKey as keyof typeof updatedZones],
          unlocked: true,
          unlockedAt: Date.now(),
        };
      });
      return {
        ...prevState,
        zones: updatedZones,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    if (confirm('Are you sure you want to reset ALL progress? This cannot be undone.')) {
      localStorage.removeItem('focus-grove-save');
      window.location.reload();
    }
  }, []);

  return (
    <GameContext.Provider
      value={{
        gameState,
        startSession,
        endSession,
        attemptGrowNode,
        canGrowNode,
        addFocus,
        addDedication,
        unlockAllZones,
        resetProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export { GameContext };
export type { GameContextType };
