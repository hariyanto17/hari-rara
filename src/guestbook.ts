import {
  addDoc,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase.ts'

export type GuestbookEntry = {
  id: string
  name: string
  message: string
  createdAt: Date | null
}

const guestbookCollection = collection(db, 'ucapan')

export async function fetchGuestbookEntries() {
  const latestEntriesQuery = query(
    guestbookCollection,
    orderBy('createdAt', 'desc'),
    limit(50),
  )
  const snapshot = await getDocs(latestEntriesQuery)

  return snapshot.docs.map((entry): GuestbookEntry => {
    const data = entry.data()
    if (
      typeof data.name !== 'string' ||
      typeof data.message !== 'string' ||
      !(data.createdAt instanceof Timestamp)
    ) {
      throw new Error(`Format ucapan tidak valid (ID dokumen: ${entry.id}).`)
    }

    return {
      id: entry.id,
      name: data.name,
      message: data.message,
      createdAt: data.createdAt.toDate(),
    }
  })
}

export function saveGuestbookEntry(name: string, message: string) {
  return addDoc(guestbookCollection, {
    name,
    message,
    createdAt: serverTimestamp(),
  })
}
