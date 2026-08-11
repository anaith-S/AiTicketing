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
    <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 mb-6 shadow-ordixa flex flex-wrap gap-3 items-center justify-between">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[240px]">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
        <input
          type="text"
          placeholder="Filter by ticket ID, subject, customer, or keywords..."
          value={filters.search || ''}
          onChange={(e) => update('search', e.target.value)}
          className="w-full bg-[#f2f4f2] border border-slate-200 rounded-full pl-10 pr-9 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white transition-all font-medium"
        />
        {filters.search && (
          <button
            onClick={() => update('search', '')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Select Controls */}
      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
        {/* Category */}
        <select
          value={filters.category || ''}
          onChange={(e) => update('category', e.target.value)}
          className="bg-[#f2f4f2] border border-slate-200 text-slate-800 rounded-full px-3.5 py-2.5 focus:outline-none focus:border-[#28b423] cursor-pointer"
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
          className="bg-[#f2f4f2] border border-slate-200 text-slate-800 rounded-full px-3.5 py-2.5 focus:outline-none focus:border-[#28b423] capitalize cursor-pointer"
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
          className="bg-[#f2f4f2] border border-slate-200 text-slate-800 rounded-full px-3.5 py-2.5 focus:outline-none focus:border-[#28b423] capitalize cursor-pointer"
        >
          <option value="">All Priorities</option>
          {Object.values(TICKET_PRIORITY).map((p) => (
            <option key={p} value={p}>
              {p.toUpperCase()}
            </option>
          ))}
        </select>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="px-3.5 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold flex items-center gap-1.5 transition-colors border border-rose-200"
          >
            <X size={14} /> Clear
          </button>
        )}
      </div>
    </div>
  )
}
