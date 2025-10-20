/**
 * Interactive Pet System
 * Inspired by Tamagotchi and virtual pet games
 */

export const PET_NEEDS = {
  HUNGER: 'hunger',
  HAPPINESS: 'happiness',
  HEALTH: 'health',
  ENERGY: 'energy'
}

export const PET_MOODS = {
  HAPPY: 'happy',
  EXCITED: 'excited',
  SAD: 'sad',
  HUNGRY: 'hungry',
  SLEEPING: 'sleeping',
  SICK: 'sick',
  CELEBRATING: 'celebrating'
}

export const PET_ACTIONS = {
  FEED: 'feed',
  PLAY: 'play',
  PET: 'pet',
  HEAL: 'heal',
  SLEEP: 'sleep'
}

// Initialize default pet stats
export function getDefaultPetStats() {
  return {
    hunger: 80,
    happiness: 80,
    health: 100,
    energy: 80,
    mood: PET_MOODS.HAPPY,
    lastInteraction: new Date().toISOString(),
    lastFed: new Date().toISOString(),
    lastPlayed: new Date().toISOString(),
    totalInteractions: 0
  }
}

// Calculate current mood based on stats
export function calculateMood(stats) {
  const { hunger, happiness, health, energy } = stats
  
  if (health < 30) return PET_MOODS.SICK
  if (hunger < 20) return PET_MOODS.HUNGRY
  if (energy < 20) return PET_MOODS.SLEEPING
  if (happiness > 80 && hunger > 70) return PET_MOODS.EXCITED
  if (happiness < 30) return PET_MOODS.SAD
  
  return PET_MOODS.HAPPY
}

// Perform action and update stats
export function performAction(currentStats, action) {
  const stats = { ...currentStats }
  const now = new Date().toISOString()
  
  stats.lastInteraction = now
  stats.totalInteractions += 1
  
  switch (action) {
    case PET_ACTIONS.FEED:
      stats.hunger = Math.min(100, stats.hunger + 30)
      stats.happiness = Math.min(100, stats.happiness + 5)
      stats.lastFed = now
      break
      
    case PET_ACTIONS.PLAY:
      stats.happiness = Math.min(100, stats.happiness + 20)
      stats.energy = Math.max(0, stats.energy - 10)
      stats.hunger = Math.max(0, stats.hunger - 10)
      stats.lastPlayed = now
      break
      
    case PET_ACTIONS.PET:
      stats.happiness = Math.min(100, stats.happiness + 10)
      break
      
    case PET_ACTIONS.HEAL:
      stats.health = Math.min(100, stats.health + 30)
      stats.happiness = Math.min(100, stats.happiness + 5)
      break
      
    case PET_ACTIONS.SLEEP:
      stats.energy = Math.min(100, stats.energy + 40)
      stats.hunger = Math.max(0, stats.hunger - 5)
      break
  }
  
  stats.mood = calculateMood(stats)
  return stats
}

// Natural decay over time
export function applyTimeDecay(stats, hoursPassed) {
  const decayedStats = { ...stats }
  
  // Decay rates per hour
  decayedStats.hunger = Math.max(0, decayedStats.hunger - (hoursPassed * 3))
  decayedStats.happiness = Math.max(0, decayedStats.happiness - (hoursPassed * 2))
  decayedStats.energy = Math.max(0, decayedStats.energy - (hoursPassed * 2))
  
  // Health decreases if hunger is very low
  if (decayedStats.hunger < 20) {
    decayedStats.health = Math.max(0, decayedStats.health - (hoursPassed * 1))
  }
  
  decayedStats.mood = calculateMood(decayedStats)
  return decayedStats
}

// Get hours since last interaction
export function getHoursSince(dateString) {
  const lastTime = new Date(dateString)
  const now = new Date()
  const diffMs = now - lastTime
  return diffMs / (1000 * 60 * 60)
}

// Get pet message based on mood
export function getPetMessage(mood, petName) {
  const messages = {
    [PET_MOODS.HAPPY]: [
      `${petName} is happy to see you! 😊`,
      `${petName} is doing great!`,
      `${petName} loves spending time with you!`
    ],
    [PET_MOODS.EXCITED]: [
      `${petName} is super excited! 🎉`,
      `${petName} can't contain their joy!`,
      `${petName} is bouncing with happiness!`
    ],
    [PET_MOODS.SAD]: [
      `${petName} looks sad... Give them attention! 😢`,
      `${petName} needs some love...`,
      `${petName} misses you!`
    ],
    [PET_MOODS.HUNGRY]: [
      `${petName} is hungry! Feed them! 🍕`,
      `${petName}'s tummy is rumbling!`,
      `${petName} needs food!`
    ],
    [PET_MOODS.SLEEPING]: [
      `${petName} is sleepy... 💤`,
      `${petName} needs rest...`,
      `${petName} is dozing off...`
    ],
    [PET_MOODS.SICK]: [
      `${petName} isn't feeling well! 🤒`,
      `${petName} needs care!`,
      `${petName} looks sick...`
    ],
    [PET_MOODS.CELEBRATING]: [
      `${petName} is celebrating with you! 🎊`,
      `${petName} is so proud of you!`,
      `${petName} loves your progress!`
    ]
  }
  
  const moodMessages = messages[mood] || messages[PET_MOODS.HAPPY]
  return moodMessages[Math.floor(Math.random() * moodMessages.length)]
}

// Get emoji for mood
export function getMoodEmoji(mood) {
  const emojis = {
    [PET_MOODS.HAPPY]: '😊',
    [PET_MOODS.EXCITED]: '🤩',
    [PET_MOODS.SAD]: '😢',
    [PET_MOODS.HUNGRY]: '😋',
    [PET_MOODS.SLEEPING]: '😴',
    [PET_MOODS.SICK]: '🤒',
    [PET_MOODS.CELEBRATING]: '🎉'
  }
  return emojis[mood] || '😊'
}

// Check if action is available
export function canPerformAction(stats, action) {
  switch (action) {
    case PET_ACTIONS.PLAY:
      return stats.energy > 20
    case PET_ACTIONS.SLEEP:
      return stats.energy < 60
    case PET_ACTIONS.HEAL:
      return stats.health < 80
    default:
      return true
  }
}

