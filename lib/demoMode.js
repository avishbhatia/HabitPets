// Demo Mode - Use app without Firebase
// Data stored in localStorage (browser only)

const DEMO_USER = {
  uid: 'demo-user',
  email: 'demo@habitpets.com',
  displayName: 'Demo User',
  photoURL: null
}

export function isDemoMode() {
  return typeof window !== 'undefined' && localStorage.getItem('useDemoMode') === 'true'
}

export function enableDemoMode() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('useDemoMode', 'true')
  }
}

export function disableDemoMode() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('useDemoMode')
  }
}

export function getDemoUser() {
  return DEMO_USER
}

export function saveDemoData(key, data) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(`demo_${key}`, JSON.stringify(data))
  }
}

export function getDemoData(key) {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(`demo_${key}`)
    return data ? JSON.parse(data) : null
  }
  return null
}

