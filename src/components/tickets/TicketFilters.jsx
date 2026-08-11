import { Filter, Search, X } from 'lucide-react'
import { TICKET_CATEGORIES, TICKET_PRIORITY, TICKET_STATUS } from '../../utils/constants.js'

export default function TicketFilters({ filters, onChange }) {
  const update = (key, value) => {
    onChange({ ...filters, [key]: value || '' })
  }

  const clearAll = () => {
    onChange({ search: '', status: '', priority: '', category: '' })
  }

  const hasActiveFilters = filters.search || filters.status || filters.priority || filters.category

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 shadow-md flex flex-wrap gap-3 items-center justify-between">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[240px]">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Search by ticket ID, subject, customer or keyword..."
          value={filters.search || ''}
          onChange={(e) => update('search', e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-9 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
        />
        {filters.search && (
          <button
            onClick={() => update('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Select Controls */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {/* Category */}
        <select
          value={filters.category || ''}
          onChange={(e) => update('category', e.target.value)}
          className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500"
        >
          <option value="">All Categories</option>
          {TICKET_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        {/* Status */}
        <select
          value={filters.status || ''}
          onChange={(e) => update('status', e.target.value)}
          className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 capitalize"
        >
          <option value="">All Statuses</option>
          {Object.values(TICKET_STATUS).map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, ' ')}
            </option>
          ))}
        </select>

        {/* Priority */}
        <select
          value={filters.priority || ''}
          onChange={(e) => update('priority', e.target.value)}
          className="bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-indigo-500 capitalize"
        >
          <option value="">All Priorities</option>
          {Object.values(TICKET_PRIORITY).map((p) => (
            <option key={p} value={p}>
              {p.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Reset Button */}
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold flex items-center gap-1.5 transition-colors"
          >
            <X size={14} /> Clear Filters
          </button>
        )}
      </div>
    </div>
  )
}
