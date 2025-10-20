import { useState, useEffect } from 'react'

export default function DayEditor({ date, habits, existingEntry, onSave, onClose }) {
  const [completedHabits, setCompletedHabits] = useState([])
  
  useEffect(() => {
    if (existingEntry && existingEntry.completedHabits) {
      setCompletedHabits(existingEntry.completedHabits)
    }
  }, [existingEntry])
  
  const toggleHabit = (habitId) => {
    if (completedHabits.includes(habitId)) {
      setCompletedHabits(completedHabits.filter(id => id !== habitId))
    } else {
      setCompletedHabits([...completedHabits, habitId])
    }
  }
  
  const handleSave = () => {
    onSave(date, completedHabits)
  }
  
  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Edit Day</h2>
            <p className="text-sm text-slate-500">{formatDate(date)}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        
        <div className="space-y-3 mb-6">
          {habits.length === 0 ? (
            <p className="text-center text-slate-500 py-8">No habits to track</p>
          ) : (
            habits.map(habit => (
              <button
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`
                  w-full p-4 rounded-xl border-2 transition-all text-left
                  ${completedHabits.includes(habit.id) 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-slate-800">{habit.name}</div>
                    <div className="text-sm text-slate-500">{habit.target}</div>
                  </div>
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                    ${completedHabits.includes(habit.id)
                      ? 'border-green-500 bg-green-500'
                      : 'border-slate-300'
                    }
                  `}>
                    {completedHabits.includes(habit.id) && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
        
        <div className="bg-slate-50 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Completed:</span>
            <span className="font-bold text-indigo-600">{completedHabits.length} / {habits.length}</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-slate-600">Points:</span>
            <span className="font-bold text-green-600">
              +{completedHabits.length * 10 + (completedHabits.length === habits.length && habits.length > 0 ? 20 : 0)}
            </span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 font-semibold text-slate-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 font-semibold text-white transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

