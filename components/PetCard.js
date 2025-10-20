import React from 'react';
import { petStageFromStreak } from '../lib/pets';

export default function PetCard({ pet, streak=0, onBuy }) {
  const stage = petStageFromStreak(streak);
  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="text-4xl">{pet.emoji}</div>
      <h3 className="text-lg font-semibold mt-2">{pet.name}</h3>
      <p className="text-sm text-slate-500">Stage: {stage} (streak {streak})</p>
      <div className="mt-3 flex gap-2">
        {pet.price ? (
          <button onClick={() => onBuy && onBuy(pet)} className="px-3 py-1 rounded bg-indigo-600 text-white">Buy — ₹{pet.price}</button>
        ) : (
          <span className="px-3 py-1 rounded bg-green-100 text-green-800">Free</span>
        )}
      </div>
    </div>
  )
}
