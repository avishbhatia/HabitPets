import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from './firebase'

export async function getUserData(userId) {
  if (!db) return null
  
  try {
    const userRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userRef)
    
    if (userSnap.exists()) {
      return userSnap.data()
    }
    return null
  } catch (error) {
    console.error('Error getting user data:', error)
    return null
  }
}

export async function updateUserHabits(userId, habits) {
  if (!db) return
  
  try {
    const userRef = doc(db, 'users', userId)
    await updateDoc(userRef, { habits })
  } catch (error) {
    console.error('Error updating habits:', error)
    throw error
  }
}

export async function updateUserStreak(userId, streak) {
  if (!db) return
  
  try {
    const userRef = doc(db, 'users', userId)
    await updateDoc(userRef, { streak })
  } catch (error) {
    console.error('Error updating streak:', error)
    throw error
  }
}

export async function updateUserPet(userId, activePet) {
  if (!db) return
  
  try {
    const userRef = doc(db, 'users', userId)
    await updateDoc(userRef, { activePet })
  } catch (error) {
    console.error('Error updating pet:', error)
    throw error
  }
}

export async function updateUserOwnedPets(userId, ownedPets) {
  if (!db) return
  
  try {
    const userRef = doc(db, 'users', userId)
    await updateDoc(userRef, { ownedPets })
  } catch (error) {
    console.error('Error updating owned pets:', error)
    throw error
  }
}

