import { useAuth } from '../lib/authContext'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { enableDemoMode } from '../lib/demoMode'

export default function Login() {
  const { user, loading, signInWithGoogle, firebaseConfigured } = useAuth()
  const router = useRouter()
  const [error, setError] = useState('')
  const [signingIn, setSigningIn] = useState(false)

  const handleDemoMode = () => {
    enableDemoMode()
    router.push('/')
  }

  useEffect(() => {
    if (!loading && user) {
      router.push('/')
    }
  }, [user, loading, router])

  const handleGoogleSignIn = async () => {
    setError('')
    setSigningIn(true)
    try {
      await signInWithGoogle()
    } catch (error) {
      console.error('Sign in error:', error)
      if (error.code === 'auth/configuration-not-found' || error.code === 'auth/invalid-api-key') {
        setError('Firebase is not configured. Please add your Firebase credentials to .env.local')
      } else {
        setError('Failed to sign in. Please try again.')
      }
    } finally {
      setSigningIn(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-800 mb-2">🐾 Habit Pets</h1>
            <p className="text-slate-600">Build habits, grow your pet!</p>
          </div>

          {!firebaseConfigured && (
            <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <p className="text-sm font-semibold text-yellow-900 mb-2">⚙️ Firebase Setup Required</p>
              <p className="text-xs text-yellow-800 mb-3">
                To enable Google sign-in and save your progress, you need to configure Firebase:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-xs text-yellow-800 mb-3">
                <li>Create a Firebase project at <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="underline">console.firebase.google.com</a></li>
                <li>Enable Google authentication</li>
                <li>Create Firestore database</li>
                <li>Copy config to <code className="bg-yellow-100 px-1 rounded">.env.local</code></li>
                <li>Restart the dev server</li>
              </ol>
              <a 
                href="https://github.com/yourusername/habit-pets/blob/main/FIREBASE_SETUP.md" 
                className="text-xs text-yellow-900 font-semibold underline"
              >
                📖 See FIREBASE_SETUP.md for detailed instructions
              </a>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-800">{error}</p>
              {error.includes('Firebase') && (
                <div className="mt-3 text-xs text-red-700">
                  <p className="font-semibold mb-1">Setup instructions:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Create a Firebase project at console.firebase.google.com</li>
                    <li>Enable Google authentication in Authentication section</li>
                    <li>Create a .env.local file with your Firebase config</li>
                    <li>Restart the development server</li>
                  </ol>
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleGoogleSignIn}
            disabled={signingIn || !firebaseConfigured}
            className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-300 hover:border-indigo-400 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            title={!firebaseConfigured ? 'Firebase configuration required' : 'Sign in with Google'}
          >
            {signingIn ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Sign in with Google</span>
              </>
            )}
          </button>

          <div className="mt-6 text-center text-sm text-slate-500">
            <p>Your progress will be saved securely in the cloud</p>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200">
            <p className="text-sm text-slate-600 mb-3 text-center">Or try it now without setup:</p>
            <button
              onClick={handleDemoMode}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-all"
            >
              <span>🚀 Try Demo Mode</span>
            </button>
            <p className="text-xs text-slate-500 mt-2 text-center">
              Uses browser storage - Set up Firebase later for cloud sync!
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">
            Track your habits and watch your pet grow as you build consistency!
          </p>
        </div>
      </div>
    </div>
  )
}
