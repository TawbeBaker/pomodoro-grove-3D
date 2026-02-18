import type { GameState } from '../types';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: GameState) => boolean;
  reward?: {
    focus?: number;
    title?: string;
  };
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
}

export const achievements: Achievement[] = [
  {
    id: 'first-session',
    name: 'First Steps',
    description: 'Complete your first study session',
    icon: '🌱',
    condition: (stats) => stats.playerStats.totalSessions >= 1,
    reward: { focus: 10 },
    rarity: 'common',
  },
  {
    id: 'hour-dedicated',
    name: 'Hour of Focus',
    description: 'Study for a total of 1 hour',
    icon: '⏰',
    condition: (stats) => stats.playerStats.totalDedication >= 60,
    reward: { focus: 25 },
    rarity: 'common',
  },
  {
    id: 'grove-beginnings',
    name: 'Grove Beginnings',
    description: 'Grow your first node',
    icon: '🌿',
    condition: (stats) => Object.keys(stats.nodes || {}).length >= 1,
    reward: { focus: 15 },
    rarity: 'common',
  },
  {
    id: 'persistent-studier',
    name: 'Persistent Studier',
    description: 'Study for 5 hours total',
    icon: '📚',
    condition: (stats) => stats.playerStats.totalDedication >= 300,
    reward: { focus: 50 },
    rarity: 'uncommon',
  },
  {
    id: 'forest-unlocked',
    name: 'Forest Explorer',
    description: 'Unlock the Forest zone',
    icon: '🌲',
    condition: (stats) => stats.zones?.forest?.unlocked,
    reward: { focus: 75 },
    rarity: 'uncommon',
  },
  {
    id: 'long-session',
    name: 'Marathon Session',
    description: 'Complete a 2-hour study session',
    icon: '🏃',
    condition: (stats) => stats.playerStats.longestSession >= 120,
    reward: { focus: 100 },
    rarity: 'rare',
  },
  {
    id: 'grove-master',
    name: 'Grove Master',
    description: 'Grow 20 different nodes',
    icon: '🌳',
    condition: (stats) => Object.keys(stats.nodes || {}).length >= 20,
    reward: { focus: 200 },
    rarity: 'rare',
  },
  {
    id: 'dedication-champion',
    name: 'Dedication Champion',
    description: 'Study for 30 hours total',
    icon: '👑',
    condition: (stats) => stats.playerStats.totalDedication >= 1800,
    reward: { focus: 500, title: 'Master of Focus' },
    rarity: 'legendary',
  },
  {
    id: 'spirit-grove',
    name: 'Spirit Grove',
    description: 'Unlock the legendary Spirit Grove zone',
    icon: '✨',
    condition: (stats) => stats.zones?.['spirit-grove']?.unlocked,
    reward: { focus: 1000 },
    rarity: 'legendary',
  },
];

export class AchievementManager {
  private static instance: AchievementManager;
  private unlockedAchievements: Set<string> = new Set();

  private constructor() {
    // Load from localStorage
    const saved = localStorage.getItem('focus-grove-achievements');
    if (saved) {
      this.unlockedAchievements = new Set(JSON.parse(saved));
    }
  }

  static getInstance(): AchievementManager {
    if (!AchievementManager.instance) {
      AchievementManager.instance = new AchievementManager();
    }
    return AchievementManager.instance;
  }

  checkAchievements(gameState: GameState): Achievement[] {
    const newlyUnlocked: Achievement[] = [];

    for (const achievement of achievements) {
      if (!this.unlockedAchievements.has(achievement.id) && achievement.condition(gameState)) {
        this.unlockedAchievements.add(achievement.id);
        newlyUnlocked.push(achievement);
      }
    }

    // Save to localStorage
    localStorage.setItem('focus-grove-achievements', JSON.stringify([...this.unlockedAchievements]));

    return newlyUnlocked;
  }

  getUnlockedAchievements(): Achievement[] {
    return achievements.filter(a => this.unlockedAchievements.has(a.id));
  }

  isUnlocked(achievementId: string): boolean {
    return this.unlockedAchievements.has(achievementId);
  }
}

export const achievementManager = AchievementManager.getInstance();