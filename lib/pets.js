/**
 * petGrowth: determines pet stage based on total consecutive days (streak)
 * stages:
 * 0-2: baby
 * 3-9: teen
 * 10+: adult
 */
export function petStageFromStreak(streak) {
  if (!streak || streak < 3) return 'baby';
  if (streak < 10) return 'teen';
  return 'adult';
}

export const PETS = [
  { id: 'dog', name: 'Buddy', price: 0, emoji: '🐶' },
  { id: 'cat', name: 'Mittens', price: 0, emoji: '🐱' },
  { id: 'panda', name: 'Bao', price: 499, emoji: '🐼', premium: true },
];
