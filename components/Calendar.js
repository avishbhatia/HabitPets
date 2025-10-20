import { useState } from 'react'

export default function Calendar({ habitHistory, habits, onDateSelect, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  
  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    return { daysInMonth, startingDayOfWeek, year, month }
  }
  
  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth)
  
  const previousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1))
  }
  
  const nextMonth = () => {
    const today = new Date()
    if (year < today.getFullYear() || (year === today.getFullYear() && month < today.getMonth())) {
      setCurrentMonth(new Date(year, month + 1, 1))
    }
  }
  
  const getDayStatus = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const entry = habitHistory.find(h => h.date === dateStr)
    
    if (!entry) return { status: 'none', percentage: 0 }
    
    const percentage = habits.length > 0 ? (entry.completedCount / habits.length) * 100 : 0
    
    if (percentage === 100) return { status: 'complete', percentage }
    if (percentage > 0) return { status: 'partial', percentage }
    return { status: 'none', percentage }
  }
  
  const isToday = (day) => {
    const today = new Date()
    return day === today.getDate() && 
           month === today.getMonth() && 
           year === today.getFullYear()
  }
  
  const isFuture = (day) => {
    const date = new Date(year, month, day)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date > today
  }
  
  const handleDayClick = (day) => {
    if (isFuture(day)) return
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    onDateSelect(dateStr)
  }
  
  const days = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />)
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const { status, percentage } = getDayStatus(day)
    const today = isToday(day)
    const future = isFuture(day)
    
    days.push(
      <button
        key={day}
        onClick={() => handleDayClick(day)}
        disabled={future}
        className={`
          aspect-square rounded-lg flex flex-col items-center justify-center
          text-sm transition-all relative overflow-hidden
          ${future ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 cursor-pointer'}
          ${today ? 'ring-2 ring-indigo-500 font-bold' : ''}
          ${status === 'complete' ? 'bg-green-500 text-white' : ''}
          ${status === 'partial' ? 'bg-yellow-400 text-slate-800' : ''}
          ${status === 'none' && !future ? 'bg-slate-100 hover:bg-slate-200' : ''}
          ${future ? 'bg-slate-50' : ''}
        `}
      >
        {status !== 'none' && (
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white/30" 
            style={{ height: `${percentage}%` }}
          />
        )}
        <span className="relative z-10">{day}</span>
      </button>
    )
  }
  
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December']
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            {monthNames[month]} {year}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={previousMonth}
            className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={nextMonth}
            disabled={month === new Date().getMonth() && year === new Date().getFullYear()}
            className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>
        
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-semibold text-slate-500">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2 mb-4">
          {days}
        </div>
        
        <div className="flex items-center justify-center gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-green-500" />
            <span>All done</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-yellow-400" />
            <span>Some done</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 rounded bg-slate-100" />
            <span>None</span>
          </div>
        </div>
      </div>
    </div>
  )
}

