import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Clock, ShieldAlert, Sparkles, User } from 'lucide-react'
import { PRIORITY_COLORS, STATUS_COLORS, STATUS_LABELS } from '../../utils/constants.js'
import { formatRelative } from '../../utils/formatters.js'

export default function TicketCard({ ticket, basePath }) {
  const isCritical = ticket.priority === 'critical'

  return (
    <Link
      to={`${basePath}/${ticket.id}`}
      className={`group block bg-slate-900 border rounded-2xl p-4 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 ${
        isCritical
          ? 'border-red-500/50 bg-gradient-to-r from-red-950/20 via-slate-900 to-slate-900 shadow-red-950/20'
          : 'border-slate-800 hover:border-indigo-500/50 hover:bg-slate-850'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left main info */}
        <div className="space-y-1.5 min-w-0 flex-1">
          {/* Top meta tags */}
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold">
            <span className="font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
              #{ticket.id}
            </span>
            <span className="bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded-full">
              {ticket.category}
            </span>
            {ticket.customerType && (
              <span
                className={`px-2 py-0.5 rounded-full border ${
                  ticket.customerType === 'Enterprise'
                    ? 'bg-purple-950 text-purple-300 border-purple-800'
                    : ticket.customerType === 'VIP'
                    ? 'bg-amber-950 text-amber-300 border-amber-800'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {ticket.customerType} Tier
              </span>
            )}
            {ticket.productModule && (
              <span className="text-slate-400 hidden sm:inline">• {ticket.productModule}</span>
            )}
          </div>

          {/* Ticket Subject */}
          <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-1">
            {ticket.subject}
          </h4>

          {/* Description snippet */}
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{ticket.description}</p>
        </div>

        {/* Right Status & Priority Badges */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span
            className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border shadow-sm ${
              STATUS_COLORS[ticket.status] || 'bg-slate-800 text-slate-300'
            }`}
          >
            {STATUS_LABELS[ticket.status] || ticket.status}
          </span>

          <span
            className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-md border ${
              PRIORITY_COLORS[ticket.priority] || 'bg-slate-800 text-slate-400'
            }`}
          >
            {ticket.priority?.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-3.5 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <User size={12} className="text-slate-500" />
            <span className="text-slate-300">{ticket.customerName || ticket.customerEmail}</span>
          </span>
          <span className="hidden md:flex items-center gap-1 text-slate-400">
            Assigned: <strong className="text-slate-200 font-normal">{ticket.assignedAgentName || 'Unassigned'}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 font-mono text-[10px]">
            <Clock size={12} className="text-slate-500" />
            {formatRelative(ticket.createdAt)}
          </span>
          <ArrowRight size={14} className="text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </Link>
  )
}
