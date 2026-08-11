import { format, formatDistanceToNow } from 'date-fns'

// Firestore Timestamp -> JS Date, tolerant of already-converted values
export function toDate(timestamp) {
  if (!timestamp) return null
  if (timestamp.toDate) return timestamp.toDate()
  return new Date(timestamp)
}

export function formatDate(timestamp, pattern = 'MMM d, yyyy h:mm a') {
  const date = toDate(timestamp)
  return date ? format(date, pattern) : '—'
}

export function formatRelative(timestamp) {
  const date = toDate(timestamp)
  return date ? formatDistanceToNow(date, { addSuffix: true }) : '—'
}
