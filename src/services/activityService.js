import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from 'firebase/firestore'
import { db } from './firebase.js'

const logsRef = collection(db, 'activityLogs')

const localLogs = []

export async function logActivity({ userId, userName, userRole, action, targetType, targetId, details }) {
  const logEntry = {
    userId: userId || 'system',
    userName: userName || 'System / AI',
    userRole: userRole || 'system',
    action,
    targetType,
    targetId: targetId || null,
    details,
    timestamp: new Date().toISOString(),
  }

  localLogs.unshift({ id: 'log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6), ...logEntry })

  try {
    await addDoc(logsRef, {
      ...logEntry,
      timestamp: serverTimestamp(),
    })
  } catch (err) {
    console.warn('Firestore activity log write fallback to local:', err)
  }
}

export async function getActivityLogs(limitCount = 25) {
  try {
    const q = query(logsRef, orderBy('timestamp', 'desc'), limit(limitCount))
    const snap = await getDocs(q)
    if (!snap.empty) {
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
    }
  } catch (err) {
    console.warn('Firestore activity log fetch fallback to local:', err)
  }
  return localLogs.slice(0, limitCount)
}
