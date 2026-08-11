import { useEffect, useState, useCallback } from 'react'
import { listTickets } from '../services/ticketService.js'

// Reusable list-fetching hook used by customer/agent/admin ticket views.
// Re-fetches whenever the filters object changes.
export function useTickets({ role, uid, status, category, priority, pageSize = 20 }) {
  const [tickets, setTickets] = useState([])
  const [lastDoc, setLastDoc] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPage = useCallback(
    async (cursor = null) => {
      setLoading(true)
      try {
        const result = await listTickets({ role, uid, status, category, priority, pageSize, cursor })
        setTickets((prev) => (cursor ? [...prev, ...result.tickets] : result.tickets))
        setLastDoc(result.lastDoc)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [role, uid, status, category, priority, pageSize]
  )

  useEffect(() => {
    fetchPage(null)
  }, [fetchPage])

  return {
    tickets,
    loading,
    error,
    hasMore: !!lastDoc,
    loadMore: () => fetchPage(lastDoc),
    refresh: () => fetchPage(null),
  }
}
