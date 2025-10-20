import { PETS } from '../lib/pets'
import Link from 'next/link'

export default function Admin() {
  return (
    <div className="container">
      <Link href="/" className="text-indigo-600">← Back Home</Link>
      <h1 className="text-2xl font-bold mt-4">Admin (stub)</h1>
      <p className="mt-3">Add / manage pets and prices in production (connect to Firestore).</p>
      <ul className="mt-4 space-y-2">
        {PETS.map(p => (
          <li key={p.id} className="p-3 bg-white rounded shadow-sm flex items-center justify-between">
            <span>
              {p.emoji} <strong>{p.name}</strong> — ₹{p.price || 'Free'}
              {p.premium && <span className="ml-2 px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded">Premium</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
