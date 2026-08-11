import TicketCard from './TicketCard.jsx'
import LoadingSpinner from '../common/LoadingSpinner.jsx'
import { Inbox, Sparkles } from 'lucide-react'

export default function TicketList({ tickets = [], loading = false, basePath = '/customer/tickets', page = 1, totalPages = 1, onPageChange }) {
  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#28b423] border-t-transparent" />
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fetching Tickets Matrix...</p>
      </div>
    )
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-12 text-center space-y-3 shadow-ordixa">
        <div className="w-14 h-14 rounded-2xl bg-[#e9f8e8] text-[#28b423] flex items-center justify-center mx-auto font-bold">
          <Inbox size={28} />
        </div>
        <h4 className="text-base font-extrabold text-slate-900">No Tickets Found</h4>
        <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
          No support tickets match your current filters. Try adjusting search terms or clear filters.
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

      {/* Pagination Controls (Ordixa Style) */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-[#e4ebe4] text-xs font-semibold text-slate-500">
          <span>
            Page {page} of {totalPages} ({tickets.length} tickets displayed)
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => onPageChange?.(page - 1)}
              className="px-4 py-2 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-800 disabled:opacity-40 disabled:hover:bg-[#f2f4f2] font-bold border border-slate-200 transition-all"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => onPageChange?.(page + 1)}
              className="px-4 py-2 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white disabled:opacity-40 font-bold shadow-ordixa-green transition-all"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
