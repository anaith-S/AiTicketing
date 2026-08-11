import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase.js'
import { ROLES } from '../utils/constants.js'

// Registers a new user in Firebase Auth + creates their Firestore user doc.
// Role defaults to CUSTOMER — agent/admin accounts should be provisioned by
// an admin (via a Cloud Function) rather than self-registration.
export async function registerUser({ email, password, displayName, role = ROLES.CUSTOMER }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName })

  await setDoc(doc(db, 'users', cred.user.uid), {
    uid: cred.user.uid,
    email,
    displayName,
    role,
    createdAt: serverTimestamp(),
  })

  return cred.user
}

export async function loginUser({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export async function logoutUser() {
  await signOut(auth)
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid))
  return snap.exists() ? snap.data() : null
}
