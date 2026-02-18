import type { LoreFragment } from '../types';

export const loreFragments: LoreFragment[] = [
  {
    id: 'lore-001',
    title: 'The First Caretaker',
    content: 'Long ago, someone else tended this grove. They studied beneath these same trees, their focus feeding the roots. When they left, the grove went to sleep. Now you are here.',
    dedicationRequired: 60, // 1 hour
    zone: 'meadow',
  },
  {
    id: 'lore-002',
    title: 'The Nature of Growth',
    content: 'The grove does not grow from magic, but from attention. Every moment of focus is a drop of water, a ray of sunlight. Growth is not instant. Growth is patient.',
    dedicationRequired: 180, // 3 hours
    zone: 'meadow',
  },
  {
    id: 'lore-003',
    title: 'On Waiting',
    content: 'When you leave, the grove does not wither. It simply waits. The flowers hold their petals. The creatures curl up to sleep. Nothing is lost. Nothing is judged.',
    dedicationRequired: 300, // 5 hours
  },
  {
    id: 'lore-004',
    title: 'The Forest Remembers',
    content: 'Deep in the forest, trees grow rings. Each ring is a season. Your grove has rings too—invisible, but real. Each hour of study is a ring of dedication.',
    dedicationRequired: 600, // 10 hours
    zone: 'forest',
  },
  {
    id: 'lore-005',
    title: 'The Stream\'s Wisdom',
    content: 'The stream does not rush. It flows steadily, wearing away stone not through force, but through patience. Your focus is like water—gentle, persistent, reshaping the world.',
    dedicationRequired: 900, // 15 hours
    zone: 'riverbank',
  },
  {
    id: 'lore-006',
    title: 'Why Creatures Come',
    content: 'The creatures are not summoned. They choose to come. When a place is cared for, when it is safe and growing, life finds it. You have made a place worth living in.',
    dedicationRequired: 1200, // 20 hours
  },
  {
    id: 'lore-007',
    title: 'The Spirits',
    content: 'Some say spirits dwell in places loved enough. Not ghosts, but echoes of care. Every grove that has been tended holds these echoes. You are creating them now.',
    dedicationRequired: 1800, // 30 hours
  },
  {
    id: 'lore-008',
    title: 'The Truth About Perfection',
    content: 'The grove will never be finished. There is no final form, no completed state. It simply grows, as you grow. That is not a flaw. That is the point.',
    dedicationRequired: 2400, // 40 hours
  },
  {
    id: 'lore-009',
    title: 'What the Grove Gives Back',
    content: 'You give the grove your focus, and it grows. But what does it give you? Not productivity. Not achievement. It gives you proof that your effort matters. That showing up changes things.',
    dedicationRequired: 3000, // 50 hours
  },
  {
    id: 'lore-010',
    title: 'The Spirit Guardian',
    content: 'At the heart of every grove, a spirit sleeps. It wakes only for those who have shown true dedication. Not perfection—dedication. The willingness to return, again and again.',
    dedicationRequired: 3600, // 60 hours
    zone: 'spirit-grove',
  },
];

export const getLoreByDedication = (dedication: number): LoreFragment[] => {
  return loreFragments.filter(lore => dedication >= lore.dedicationRequired);
};

export const getUnlockableLore = (dedication: number, alreadyUnlocked: string[]): LoreFragment[] => {
  return loreFragments.filter(
    lore => dedication >= lore.dedicationRequired && !alreadyUnlocked.includes(lore.id)
  );
};
