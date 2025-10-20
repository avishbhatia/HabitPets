import Link from 'next/link'
import InteractivePet from '../components/InteractivePet'
import Calendar from '../components/Calendar'
import DayEditor from '../components/DayEditor'
import { PETS } from '../lib/pets'
import { useState, useEffect } from 'react'
import { useAuth } from '../lib/authContext'
import { useRouter } from 'next/router'
import { getUserData, updateUserHabits, updateUserStreak, updateUserPet } from '../lib/userService'
import { calculateDayPoints, calculateStreakDays, getTotalPoints, getWeeklyCompletion } from '../lib/pointsSystem'
import { isDemoMode, getDemoUser, saveDemoData, getDemoData, disableDemoMode } from '../lib/demoMode'
import { getDefaultPetStats, applyTimeDecay, getHoursSince, PET_MOODS } from '../lib/petSystem'
import { doc, updateDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

export default function Home() {
  const { user, loading: authLoading, signOut } = useAuth()
  const router = useRouter()
  const [habits, setHabits] = useState([])
  const [habitHistory, setHabitHistory] = useState([]) // { date: 'YYYY-MM-DD', completedHabits: [], completedCount: number, points: number }
  const [activePet, setActivePet] = useState(null)
  const [petStats, setPetStats] = useState(null)
  const [streak, setStreak] = useState(0)
  const [totalPoints, setTotalPoints] = useState(0)
  const [newHabitName, setNewHabitName] = useState('')
  const [newHabitTarget, setNewHabitTarget] = useState('')
  const [showAddHabit, setShowAddHabit] = useState(false)
  const [showCalendar, setShowCalendar] = useState(false)
  const [showDayEditor, setShowDayEditor] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading && !user && !isDemoMode()) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  useEffect(() => {
    async function loadUserData() {
      const currentUser = user || (isDemoMode() ? getDemoUser() : null)
      if (!currentUser) return
      
      setLoading(true)
      try {
        // Demo mode - use localStorage
        if (isDemoMode()) {
          const habits = getDemoData('habits') || []
          const habitHistory = getDemoData('habitHistory') || []
          const activePetId = getDemoData('activePet') || 'dog'
          const streak = getDemoData('streak') || 0
          let stats = getDemoData('petStats') || getDefaultPetStats()
          
          // Apply time decay
          const hoursPassed = getHoursSince(stats.lastInteraction)
          if (hoursPassed > 1) {
            stats = applyTimeDecay(stats, hoursPassed)
            saveDemoData('petStats', stats)
          }
          
          setHabits(habits)
          setHabitHistory(habitHistory)
          setStreak(streak)
          setPetStats(stats)
          setTotalPoints(getTotalPoints(habitHistory))
          
          const pet = PETS.find(p => p.id === activePetId)
          setActivePet(pet || PETS[0])
          setLoading(false)
          return
        }
        
        // Firebase mode
        const userData = await getUserData(currentUser.uid)
        
        if (userData) {
          setHabits(userData.habits || [])
          setHabitHistory(userData.habitHistory || [])
          setStreak(userData.streak || 0)
          setTotalPoints(getTotalPoints(userData.habitHistory || []))
          
          let stats = userData.petStats || getDefaultPetStats()
          // Apply time decay
          const hoursPassed = getHoursSince(stats.lastInteraction)
          if (hoursPassed > 1) {
            stats = applyTimeDecay(stats, hoursPassed)
          }
          setPetStats(stats)
          
          const pet = PETS.find(p => p.id === userData.activePet)
          setActivePet(pet || PETS[0])
        } else {
          const defaultHabits = []
          setHabits(defaultHabits)
          setHabitHistory([])
          setActivePet(PETS[0])
          setPetStats(getDefaultPetStats())
          setStreak(0)
          setTotalPoints(0)
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadUserData()
  }, [user])

  const saveUserData = async (updatedHabits, updatedHistory) => {
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!currentUser) return
    
    try {
      const newStreak = calculateStreakDays(updatedHistory)
      setStreak(newStreak)
      setTotalPoints(getTotalPoints(updatedHistory))
      
      // Demo mode - save to localStorage
      if (isDemoMode()) {
        saveDemoData('habits', updatedHabits)
        saveDemoData('habitHistory', updatedHistory)
        saveDemoData('streak', newStreak)
        saveDemoData('petStats', petStats)
        return
      }
      
      // Firebase mode
      if (db) {
        const userRef = doc(db, 'users', currentUser.uid)
        await updateDoc(userRef, {
          habits: updatedHabits,
          habitHistory: updatedHistory,
          streak: newStreak,
          petStats: petStats
        })
      }
    } catch (error) {
      console.error('Error saving data:', error)
    }
  }

  const addHabit = async () => {
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!newHabitName.trim() || !currentUser) return
    
    const newHabit = {
      id: Date.now().toString(),
      name: newHabitName,
      target: newHabitTarget || 'Daily',
      createdAt: new Date().toISOString()
    }
    const updated = [...habits, newHabit]
    setHabits(updated)
    
    try {
      if (isDemoMode()) {
        saveDemoData('habits', updated)
      } else {
        await updateUserHabits(currentUser.uid, updated)
      }
      setNewHabitName('')
      setNewHabitTarget('')
      setShowAddHabit(false)
    } catch (error) {
      console.error('Error adding habit:', error)
    }
  }

  const deleteHabit = async (habitId) => {
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!currentUser) return
    
    const updated = habits.filter(h => h.id !== habitId)
    setHabits(updated)
    
    try {
      if (isDemoMode()) {
        saveDemoData('habits', updated)
      } else {
        await updateUserHabits(currentUser.uid, updated)
      }
    } catch (error) {
      console.error('Error deleting habit:', error)
    }
  }

  const checkInHabit = async (habitId) => {
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!currentUser) return
    
    const today = new Date().toISOString().split('T')[0]
    const todayEntry = habitHistory.find(h => h.date === today)
    
    let updatedHistory
    if (todayEntry) {
      const isCompleted = todayEntry.completedHabits.includes(habitId)
      const newCompleted = isCompleted
        ? todayEntry.completedHabits.filter(id => id !== habitId)
        : [...todayEntry.completedHabits, habitId]
      
      const points = calculateDayPoints(habits, newCompleted)
      
      updatedHistory = habitHistory.map(h => 
        h.date === today 
          ? { ...h, completedHabits: newCompleted, completedCount: newCompleted.length, points }
          : h
      )
    } else {
      const newCompleted = [habitId]
      const points = calculateDayPoints(habits, newCompleted)
      
      updatedHistory = [
        { date: today, completedHabits: newCompleted, completedCount: 1, points },
        ...habitHistory
      ]
    }
    
    setHabitHistory(updatedHistory)
    
    // Check if all habits completed - make pet celebrate!
    const updatedTodayEntry = updatedHistory.find(h => h.date === today)
    if (updatedTodayEntry && updatedTodayEntry.completedCount === habits.length && habits.length > 0) {
      const celebratingStats = { ...petStats, mood: PET_MOODS.CELEBRATING, happiness: Math.min(100, petStats.happiness + 10) }
      setPetStats(celebratingStats)
    }
    
    await saveUserData(habits, updatedHistory)
  }

  const handlePetStatsUpdate = async (newStats) => {
    setPetStats(newStats)
    
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!currentUser) return
    
    try {
      if (isDemoMode()) {
        saveDemoData('petStats', newStats)
      } else if (db) {
        const userRef = doc(db, 'users', currentUser.uid)
        await updateDoc(userRef, { petStats: newStats })
      }
    } catch (error) {
      console.error('Error saving pet stats:', error)
    }
  }

  const handleDateSelect = (date) => {
    setSelectedDate(date)
    setShowCalendar(false)
    setShowDayEditor(true)
  }

  const handleDaySave = async (date, completedHabitIds) => {
    const points = calculateDayPoints(habits, completedHabitIds)
    const existingIndex = habitHistory.findIndex(h => h.date === date)
    
    let updatedHistory
    if (existingIndex >= 0) {
      updatedHistory = [...habitHistory]
      updatedHistory[existingIndex] = {
        date,
        completedHabits: completedHabitIds,
        completedCount: completedHabitIds.length,
        points
      }
    } else {
      updatedHistory = [
        ...habitHistory,
        {
          date,
          completedHabits: completedHabitIds,
          completedCount: completedHabitIds.length,
          points
        }
      ].sort((a, b) => b.date.localeCompare(a.date))
    }
    
    setHabitHistory(updatedHistory)
    setShowDayEditor(false)
    await saveUserData(habits, updatedHistory)
  }

  const changePet = async (petId) => {
    const currentUser = user || (isDemoMode() ? getDemoUser() : null)
    if (!currentUser) return
    
    const pet = PETS.find(p => p.id === petId)
    if (pet && pet.price === 0) {
      setActivePet(pet)
      
      try {
        if (isDemoMode()) {
          saveDemoData('activePet', pet.id)
        } else {
          await updateUserPet(currentUser.uid, pet.id)
        }
      } catch (error) {
        console.error('Error changing pet:', error)
      }
    }
  }

  const handleSignOut = async () => {
    try {
      if (isDemoMode()) {
        disableDemoMode()
        router.push('/login')
      } else {
        await signOut()
        router.push('/login')
      }
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const getTodayCompletion = () => {
    const today = new Date().toISOString().split('T')[0]
    const todayEntry = habitHistory.find(h => h.date === today)
    return todayEntry?.completedHabits || []
  }

  const todayCompleted = getTodayCompletion()
  const weeklyData = getWeeklyCompletion(habitHistory, habits)

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-indigo-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-slate-600 font-medium">Loading your journey...</p>
        </div>
      </div>
    )
  }

  const currentUser = user || (isDemoMode() ? getDemoUser() : null)
  if (!currentUser || !activePet) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-indigo-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                🐾 Habit Pets
              </h1>
              {isDemoMode() && (
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">
                  DEMO MODE
                </span>
              )}
            </div>
            <nav className="flex items-center gap-4">
              <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white">
                {currentUser.photoURL && (
                  <img src={currentUser.photoURL} alt="Profile" className="w-8 h-8 rounded-full ring-2 ring-white" />
                )}
                <span className="text-sm font-semibold">{currentUser.displayName?.split(' ')[0] || 'Demo'}</span>
              </div>
              <Link href="/shop" className="px-4 py-2 rounded-full bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors">
                🏪 Shop
              </Link>
              <button onClick={handleSignOut} className="px-4 py-2 rounded-full text-slate-600 hover:bg-white hover:text-red-600 transition-colors">
                Logout
              </button>
        </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-sm font-semibold opacity-90 mb-1">🔥 Current Streak</div>
            <div className="text-4xl font-black">{streak} days</div>
            <div className="text-xs opacity-75 mt-2">Complete 1+ habits daily to maintain!</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-sm font-semibold opacity-90 mb-1">⭐ Total Points</div>
            <div className="text-4xl font-black">{totalPoints}</div>
            <div className="text-xs opacity-75 mt-2">10pts per habit + 20pts bonus!</div>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-400 to-indigo-600 rounded-2xl p-6 text-white shadow-lg transform hover:scale-105 transition-transform">
            <div className="text-sm font-semibold opacity-90 mb-1">📊 Today's Progress</div>
            <div className="text-4xl font-black">{todayCompleted.length}/{habits.length}</div>
            <div className="text-xs opacity-75 mt-2">{todayCompleted.length === habits.length && habits.length > 0 ? 'Perfect! 🎉' : 'Keep going!'}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Habits */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Today's Habits</h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowCalendar(true)}
                    className="px-4 py-2 rounded-xl bg-purple-100 text-purple-700 font-semibold hover:bg-purple-200 transition-colors flex items-center gap-2"
                  >
                    📅 Calendar
                  </button>
                  <button 
                    onClick={() => setShowAddHabit(!showAddHabit)} 
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {showAddHabit && (
                <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-200">
                  <input 
                    type="text"
                    placeholder="Habit name (e.g., Drink 8 glasses of water)"
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                    className="w-full px-4 py-3 rounded-lg border-2 border-indigo-200 focus:border-indigo-400 focus:outline-none mb-2 font-medium"
                  />
                  <input 
                    type="text"
                    placeholder="Target (optional, e.g., 8 glasses)"
                    value={newHabitTarget}
                    onChange={(e) => setNewHabitTarget(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                    className="w-full px-4 py-3 rounded-lg border-2 border-indigo-200 focus:border-indigo-400 focus:outline-none mb-3"
                  />
                  <div className="flex gap-2">
                    <button onClick={addHabit} className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-bold hover:from-green-600 hover:to-green-700 transition-all">
                      ✓ Save Habit
                    </button>
                    <button onClick={() => setShowAddHabit(false)} className="px-4 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {habits.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🎯</div>
                    <p className="text-lg text-slate-600 mb-4">No habits yet!</p>
                    <button 
                      onClick={() => setShowAddHabit(true)}
                      className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
                    >
                      Create Your First Habit
                    </button>
                  </div>
                ) : (
                  habits.map(habit => {
                    const isCompleted = todayCompleted.includes(habit.id)
                    return (
                      <div
                        key={habit.id}
                        className={`
                          p-4 rounded-xl border-2 transition-all transform hover:scale-[1.02]
                          ${isCompleted 
                            ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-300' 
                            : 'bg-white border-slate-200 hover:border-indigo-300'
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="font-bold text-slate-800 text-lg">{habit.name}</div>
                            <div className="text-sm text-slate-500">{habit.target}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => checkInHabit(habit.id)} 
                              className={`
                                px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-110
                                ${isCompleted 
                                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg' 
                                  : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:shadow-lg'
                                }
                              `}
                            >
                              {isCompleted ? '✓ Done!' : 'Check In'}
                            </button>
                            <button 
                              onClick={() => deleteHabit(habit.id)} 
                              className="w-10 h-10 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition-colors flex items-center justify-center font-bold"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </div>

            {/* Weekly Progress */}
            {habits.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Weekly Progress</h3>
                <div className="flex items-end justify-between gap-2 h-48">
                  {weeklyData.map((day, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                      <div className="flex-1 w-full relative">
                        <div className="absolute bottom-0 w-full bg-gradient-to-t from-indigo-200 to-indigo-100 rounded-t-lg" style={{ height: '100%', opacity: 0.2 }}></div>
                        <div 
                          className="absolute bottom-0 w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-lg transition-all duration-500 hover:from-purple-600 hover:to-purple-400" 
                          style={{ height: `${day.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-bold text-slate-600">{day.day}</div>
                        <div className="text-xs text-slate-400">{day.completed}/{day.total}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Interactive Pet */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Your Pet</h3>
              <InteractivePet 
                pet={activePet} 
                streak={streak} 
                petStats={petStats || getDefaultPetStats()}
                onUpdateStats={handlePetStatsUpdate}
              />
              
              <div className="mt-4">
                <h4 className="text-sm font-semibold text-slate-600 mb-2">Switch Pet (Free)</h4>
                <div className="flex gap-2">
                  {PETS.filter(p => p.price === 0).map(pet => (
                    <button
                      key={pet.id}
                      onClick={() => changePet(pet.id)}
                      className={`
                        flex-1 px-3 py-3 rounded-xl border-2 text-2xl transition-all transform hover:scale-110
                        ${activePet.id === pet.id 
                          ? 'bg-gradient-to-br from-indigo-100 to-purple-100 border-indigo-400 shadow-lg' 
                          : 'bg-white border-slate-200 hover:border-indigo-300'
                        }
                      `}
                      title={pet.name}
                    >
                      {pet.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Tips & Info</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <span>💡</span>
                  <span>Complete <strong>at least 1 habit</strong> daily to maintain your streak!</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>⭐</span>
                  <span>Earn <strong>10 points</strong> per habit + <strong>20 bonus</strong> for completing all!</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>📅</span>
                  <span>Use the calendar to <strong>backdate entries</strong> if you missed a day!</span>
                </div>
                <div className="flex items-start gap-2">
                  <span>🐾</span>
                  <span>Your pet grows with your streak: Baby (0-2), Teen (3-9), Adult (10+)!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
          </div>

      {/* Modals */}
      {showCalendar && (
        <Calendar
          habitHistory={habitHistory}
          habits={habits}
          onDateSelect={handleDateSelect}
          onClose={() => setShowCalendar(false)}
        />
      )}

      {showDayEditor && selectedDate && (
        <DayEditor
          date={selectedDate}
          habits={habits}
          existingEntry={habitHistory.find(h => h.date === selectedDate)}
          onSave={handleDaySave}
          onClose={() => setShowDayEditor(false)}
        />
      )}
    </div>
  )
}
