import PetCard from '../components/PetCard'
import { PETS } from '../lib/pets'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useAuth } from '../lib/authContext'
import { getUserData, updateUserOwnedPets, updateUserPet } from '../lib/userService'

export default function Shop() {
  const router = useRouter()
  const { user, loading: authLoading } = useAuth()
  const [ownedPets, setOwnedPets] = useState([])
  const [activePet, setActivePet] = useState(null)
  const [loading, setLoading] = useState(true)

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    }
  }, [user, authLoading, router])

  // Load user data
  useEffect(() => {
    async function loadUserData() {
      if (!user) return
      
      setLoading(true)
      try {
        const userData = await getUserData(user.uid)
        
        if (userData) {
          setOwnedPets(userData.ownedPets || ['dog', 'cat'])
          setActivePet(userData.activePet || 'dog')
        } else {
          setOwnedPets(['dog', 'cat'])
          setActivePet('dog')
        }
      } catch (error) {
        console.error('Error loading user data:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadUserData()
  }, [user])

  async function handleBuy(pet) {
    if (!user) return
    
    if (pet.price === 0) {
      // Free pet - just add to owned
      if (!ownedPets.includes(pet.id)) {
        const updated = [...ownedPets, pet.id]
        setOwnedPets(updated)
        
        try {
          await updateUserOwnedPets(user.uid, updated)
          alert(`${pet.name} is now yours! 🎉`)
        } catch (error) {
          console.error('Error buying pet:', error)
        }
      } else {
        alert(`You already own ${pet.name}!`)
      }
      return
    }

    // Premium pet - use Stripe
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ petId: pet.id })
    })
    const json = await res.json()
    if (json.url) {
      window.location.href = json.url
    } else {
      alert('Stripe checkout is not configured yet. Add STRIPE_SECRET_KEY to .env.local to enable payments.')
    }
  }

  async function selectPet(pet) {
    if (!user) return
    
    if (ownedPets.includes(pet.id)) {
      setActivePet(pet.id)
      
      try {
        await updateUserPet(user.uid, pet.id)
        alert(`${pet.name} is now your active pet!`)
      } catch (error) {
        console.error('Error selecting pet:', error)
      }
    } else {
      alert('You need to purchase this pet first!')
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading pet shop...</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="container">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Pet Shop</h1>
        <Link href="/" className="text-indigo-600">← Back Home</Link>
      </header>

      <div className="mt-4 p-3 bg-blue-50 rounded">
        <p className="text-sm">You own: {ownedPets.length} pet{ownedPets.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {PETS.map(p => (
          <div key={p.id} className="relative">
            <PetCard pet={p} streak={0} onBuy={handleBuy} />
            {ownedPets.includes(p.id) && (
              <div className="mt-2">
                <button
                  onClick={() => selectPet(p)}
                  className={`w-full px-3 py-1 rounded ${activePet === p.id ? 'bg-green-600 text-white' : 'bg-slate-200'}`}
                >
                  {activePet === p.id ? '✓ Active' : 'Select'}
                </button>
              </div>
            )}
            {!ownedPets.includes(p.id) && (
              <div className="mt-2">
                <div className="w-full px-3 py-1 text-center text-xs bg-yellow-100 text-yellow-800 rounded">
                  Not Owned
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
