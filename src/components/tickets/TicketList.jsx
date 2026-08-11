import TicketCard from './TicketCard.jsx'
import LoadingSpinner from '../common/LoadingSpinner.jsx'
import { Inbox, Sparkles } from 'lucide-react'

export default function TicketList({ tickets = [], loading = false, basePath = '/customer/tickets', page = 1, totalPages = 1, onPageChange }) {
  if (loading) {
    return (
      <div className="py-16 flex flex-col items-center justify-center space-y-3">
        <LoadingSpinner />
        <p className="text-xs text-slate-400">Loading tickets...</p>
      </div>
    )
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
          <Inbox size={24} />
        </div>
        <h4 className="text-sm font-bold text-slate-200">No Tickets Found</h4>
        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          No support tickets match your current filters. Try searching for a different term or create a new ticket.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {tickets.map((t) => (
          <TicketCard key={t.id} ticket={t} basePath={basePath} />
        ))}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs text-slate-400">
          <span>
            Page {page} of {totalPages} ({tickets.length} tickets shown)
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => onPageChange?.(page - 1)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 disabled:hover:bg-slate-800 font-medium transition-all"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => onPageChange?.(page + 1)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 disabled:hover:bg-slate-800 font-medium transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
