import { useState, useEffect } from 'react'
import { petStageFromStreak } from '../lib/pets'
import { 
  getPetMessage, 
  getMoodEmoji, 
  PET_ACTIONS, 
  performAction,
  canPerformAction,
  PET_MOODS
} from '../lib/petSystem'

export default function InteractivePet({ pet, streak, petStats, onUpdateStats }) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [showReaction, setShowReaction] = useState(false)
  const [reactionText, setReactionText] = useState('')
  const [selectedAction, setSelectedAction] = useState(null)

  const stage = petStageFromStreak(streak)
  const mood = petStats?.mood || PET_MOODS.HAPPY
  const message = getPetMessage(mood, pet.name)
  const moodEmoji = getMoodEmoji(mood)

  const handleAction = (action) => {
    if (!canPerformAction(petStats, action)) {
      return
    }

    const newStats = performAction(petStats, action)
    onUpdateStats(newStats)

    // Animation and feedback
    setSelectedAction(action)
    setIsAnimating(true)
    
    const reactions = {
      [PET_ACTIONS.FEED]: ['Yummy! 🍕', 'Nom nom! 😋', 'Delicious! 🍰'],
      [PET_ACTIONS.PLAY]: ['Whee! 🎾', 'So fun! 🎮', 'Let\'s go! ⚽'],
      [PET_ACTIONS.PET]: ['💖', '😊', 'Purr~ 💕'],
      [PET_ACTIONS.HEAL]: ['Feeling better! 💊', 'Thanks! 🏥', 'Much better! ✨'],
      [PET_ACTIONS.SLEEP]: ['Zzz... 💤', '😴', 'Night night! 🌙']
    }

    const actionReactions = reactions[action]
    setReactionText(actionReactions[Math.floor(Math.random() * actionReactions.length)])
    setShowReaction(true)

    setTimeout(() => {
      setIsAnimating(false)
      setSelectedAction(null)
    }, 1000)

    setTimeout(() => {
      setShowReaction(false)
    }, 2000)
  }

  const getStageSize = () => {
    switch (stage) {
      case 'baby': return 'text-6xl'
      case 'teen': return 'text-7xl'
      case 'adult': return 'text-8xl'
      default: return 'text-6xl'
    }
  }

  const getStatColor = (value) => {
    if (value > 70) return 'bg-green-500'
    if (value > 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const actions = [
    { 
      id: PET_ACTIONS.FEED, 
      icon: '🍕', 
      label: 'Feed',
      color: 'from-orange-400 to-orange-600'
    },
    { 
      id: PET_ACTIONS.PLAY, 
      icon: '🎾', 
      label: 'Play',
      color: 'from-blue-400 to-blue-600'
    },
    { 
      id: PET_ACTIONS.PET, 
      icon: '💖', 
      label: 'Pet',
      color: 'from-pink-400 to-pink-600'
    }
  ]

  return (
    <div className="relative">
      {/* Pet Display */}
      <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-8 text-center relative overflow-hidden">
        {/* Background sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`
              }}
            >
              ✨
            </div>
          ))}
        </div>

        {/* Pet Emoji with animation */}
        <div className="relative">
          <div 
            className={`
              ${getStageSize()} 
              ${isAnimating ? 'animate-bounce' : 'hover:scale-110'} 
              transition-transform cursor-pointer relative inline-block
            `}
            onClick={() => handleAction(PET_ACTIONS.PET)}
          >
            {pet.emoji}
            {/* Mood indicator */}
            <div className="absolute -top-2 -right-2 text-2xl animate-bounce-slow">
              {moodEmoji}
            </div>
          </div>

          {/* Reaction bubble */}
          {showReaction && (
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full mb-2 animate-slide-in">
              <div className="bg-white rounded-full px-4 py-2 shadow-lg border-2 border-indigo-300">
                <span className="text-2xl">{reactionText}</span>
              </div>
            </div>
          )}
        </div>

        {/* Pet Info */}
        <div className="mt-4 space-y-2">
          <h3 className="text-2xl font-bold text-slate-800">{pet.name}</h3>
          <p className="text-sm text-indigo-600 font-semibold uppercase">
            {stage} • {streak} day streak
          </p>
          <p className="text-xs text-slate-600 italic">{message}</p>
        </div>

        {/* Stats Bars */}
        <div className="mt-6 space-y-3">
          {/* Hunger */}
          <div className="bg-white/50 rounded-lg p-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-600">🍕 Hunger</span>
              <span className="text-xs font-bold text-slate-700">{petStats?.hunger || 80}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStatColor(petStats?.hunger || 80)} transition-all duration-500`}
                style={{ width: `${petStats?.hunger || 80}%` }}
              />
            </div>
          </div>

          {/* Happiness */}
          <div className="bg-white/50 rounded-lg p-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-600">😊 Happiness</span>
              <span className="text-xs font-bold text-slate-700">{petStats?.happiness || 80}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStatColor(petStats?.happiness || 80)} transition-all duration-500`}
                style={{ width: `${petStats?.happiness || 80}%` }}
              />
            </div>
          </div>

          {/* Energy */}
          <div className="bg-white/50 rounded-lg p-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-600">⚡ Energy</span>
              <span className="text-xs font-bold text-slate-700">{petStats?.energy || 80}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStatColor(petStats?.energy || 80)} transition-all duration-500`}
                style={{ width: `${petStats?.energy || 80}%` }}
              />
            </div>
          </div>

          {/* Health */}
          <div className="bg-white/50 rounded-lg p-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-600">❤️ Health</span>
              <span className="text-xs font-bold text-slate-700">{petStats?.health || 100}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStatColor(petStats?.health || 100)} transition-all duration-500`}
                style={{ width: `${petStats?.health || 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-3 gap-2">
          {actions.map(action => {
            const isDisabled = !canPerformAction(petStats, action.id)
            const isActive = selectedAction === action.id
            
            return (
              <button
                key={action.id}
                onClick={() => handleAction(action.id)}
                disabled={isDisabled}
                className={`
                  relative overflow-hidden rounded-xl py-3 font-bold text-white
                  transform transition-all duration-200
                  ${isDisabled ? 'opacity-40 cursor-not-allowed' : 'hover:scale-105 hover:shadow-lg active:scale-95'}
                  ${isActive ? 'animate-pulse' : ''}
                  bg-gradient-to-br ${action.color}
                `}
              >
                <div className="text-2xl mb-1">{action.icon}</div>
                <div className="text-xs">{action.label}</div>
              </button>
            )
          })}
        </div>

        {/* Interaction Count */}
        <div className="mt-4 text-xs text-slate-500">
          💫 {petStats?.totalInteractions || 0} interactions
        </div>
      </div>
    </div>
  )
}

