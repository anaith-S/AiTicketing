import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Clock, Info, ShieldAlert, Sparkles, User, Zap } from 'lucide-react'
import { formatRelative } from '../../utils/formatters.js'

export default function TicketCard({ ticket, basePath }) {
  const isCritical = ticket.priority === 'critical'

  const priorityStyles = {
    critical: 'bg-rose-50 text-rose-700 border-rose-200',
    high: 'bg-amber-50 text-amber-700 border-amber-200',
    medium: 'bg-blue-50 text-blue-700 border-blue-200',
    low: 'bg-slate-100 text-slate-700 border-slate-200',
  }

  const statusStyles = {
    open: 'bg-amber-50 text-amber-800 border-amber-200',
    in_progress: 'bg-blue-50 text-blue-800 border-blue-200',
    resolved: 'bg-[#e9f8e8] text-[#1b8018] border-[#bdf0bb]',
    closed: 'bg-slate-100 text-slate-700 border-slate-200',
  }

  return (
    <div
      className={`bg-white border border-[#e4ebe4] rounded-3xl p-5 transition-all duration-200 shadow-ordixa hover:shadow-ordixa-lg ${
        isCritical ? 'ring-1 ring-rose-300' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left Info */}
        <div className="space-y-2 min-w-0 flex-1">
          {/* Top Meta Tags */}
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
            <span className="font-mono text-slate-500 bg-[#f2f4f2] px-2.5 py-0.5 rounded-full border border-slate-200">
              #{ticket.id}
            </span>
            <span className="bg-[#e9f8e8] text-[#1b8018] px-2.5 py-0.5 rounded-full">
              {ticket.category}
            </span>
            {ticket.customerType && (
              <span className="bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-0.5 rounded-full">
                {ticket.customerType} Tier
              </span>
            )}
            {ticket.productModule && (
              <span className="text-slate-400 font-medium hidden sm:inline">• {ticket.productModule}</span>
            )}
          </div>

          {/* Ticket Subject Link */}
          <Link to={`${basePath}/${ticket.id}`} className="block">
            <h4 className="font-extrabold text-sm text-slate-900 hover:text-[#28b423] transition-colors line-clamp-1">
              {ticket.subject}
            </h4>
          </Link>

          {/* Description snippet */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">{ticket.description}</p>
        </div>

        {/* Right Status & Priority Badges */}
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span
            className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${
              statusStyles[ticket.status] || 'bg-slate-100 text-slate-700'
            }`}
          >
            {ticket.status?.replace('_', ' ')}
          </span>

          <span
            className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
              priorityStyles[ticket.priority] || 'bg-slate-100 text-slate-700'
            }`}
          >
            {ticket.priority?.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Footer Meta & Direct Info Page Link */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <User size={13} className="text-[#28b423]" />
            <span className="text-slate-700 font-bold">{ticket.customerName || ticket.customerEmail}</span>
          </span>
          <span className="hidden md:inline text-slate-400">
            Agent: <strong className="text-slate-700 font-semibold">{ticket.assignedAgentName || 'Unassigned'}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`${basePath}/${ticket.id}/info`}
            className="px-3 py-1 rounded-full bg-[#f2f4f2] hover:bg-[#28b423] hover:text-white text-slate-700 text-[11px] font-extrabold transition-all flex items-center gap-1 border border-slate-200"
          >
            <Info size={13} /> Ticket Info Sheet
          </Link>

          <Link
            to={`${basePath}/${ticket.id}`}
            className="px-3 py-1 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-[11px] font-extrabold transition-all flex items-center gap-1 shadow-ordixa-green"
          >
            <span>Workspace</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}
