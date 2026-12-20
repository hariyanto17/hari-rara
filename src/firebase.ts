import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported } from 'firebase/analytics'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBBgiyrNuELqIOD7RtlPHd3hzwajU8Lu1w',
  authDomain: 'undangan-rhaa.firebaseapp.com',
  projectId: 'undangan-rhaa',
  storageBucket: 'undangan-rhaa.firebasestorage.app',
  messagingSenderId: '318961669155',
  appId: '1:318961669155:web:62460bf572c1651f388d96',
  measurementId: 'G-KGJRQ2KR05',
}

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

export const db = getFirestore(app)

export const analytics = isSupported().then((supported) =>
  supported ? getAnalytics(app) : null,
)
