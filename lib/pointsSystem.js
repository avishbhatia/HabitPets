/**
 * Points and Streak System
 * - Earn 10 points per habit completed
 * - Earn 20 bonus points for completing ALL habits in a day
 * - Streak maintained by completing at least 1 habit per day
 * - Streak broken if 0 habits completed in a day
 */

export const POINTS_PER_HABIT = 10
export const BONUS_ALL_COMPLETE = 20

export function calculateDayPoints(habits, completedHabitIds) {
  if (!habits || habits.length === 0) return 0
  
  const completedCount = completedHabitIds.length
  const basePoints = completedCount * POINTS_PER_HABIT
  
  // Bonus for completing all habits
  const allComplete = completedCount === habits.length && habits.length > 0
  const bonus = allComplete ? BONUS_ALL_COMPLETE : 0
  
  return basePoints + bonus
}

export function calculateStreakDays(habitHistory) {
  // habitHistory is an array of { date: 'YYYY-MM-DD', completedCount: number }
  // sorted by date descending (most recent first)
  
  if (!habitHistory || habitHistory.length === 0) return 0
  
  let streak = 0
  const today = new Date().toISOString().split('T')[0]
  
  // Check if user completed at least 1 habit today or yesterday
  const mostRecentDate = habitHistory[0]?.date
  const daysDiff = getDaysDifference(mostRecentDate, today)
  
  // If more than 1 day gap, streak is broken
  if (daysDiff > 1) return 0
  
  // Count consecutive days with at least 1 habit completed
  for (let i = 0; i < habitHistory.length; i++) {
    const entry = habitHistory[i]
    if (entry.completedCount > 0) {
      streak++
      
      // Check if next day exists and is consecutive
      if (i < habitHistory.length - 1) {
        const currentDate = entry.date
        const nextDate = habitHistory[i + 1].date
        const gap = getDaysDifference(nextDate, currentDate)
        
        if (gap > 1) break // Streak broken
      }
    } else {
      break // No habits completed, streak broken
    }
  }
  
  return streak
}

function getDaysDifference(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  const diffTime = Math.abs(d2 - d1)
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

export function getTotalPoints(habitHistory) {
  if (!habitHistory || habitHistory.length === 0) return 0
  return habitHistory.reduce((sum, entry) => sum + (entry.points || 0), 0)
}

export function getWeeklyCompletion(habitHistory, habits) {
  // Returns array of 7 days (Mon-Sun) with completion percentages
  const today = new Date()
  const weekData = []
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]
    
    const dayEntry = habitHistory.find(h => h.date === dateStr)
    const totalHabits = habits.length || 1
    const completed = dayEntry?.completedCount || 0
    const percentage = (completed / totalHabits) * 100
    
    weekData.push({
      date: dateStr,
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()],
      completed,
      total: totalHabits,
      percentage
    })
  }
  
  return weekData
}

