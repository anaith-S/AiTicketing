import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, ShieldAlert, Sparkles, UserCheck } from 'lucide-react'
import { getTicketById } from '../../services/ticketService.js'
import { getRecommendation } from '../../services/aiService.js'
import ConversationThread from '../../components/tickets/ConversationThread.jsx'
import AIRecommendationPanel from '../../components/tickets/AIRecommendationPanel.jsx'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { PRIORITY_COLORS, STATUS_COLORS, STATUS_LABELS } from '../../utils/constants.js'
import { formatDate } from '../../utils/formatters.js'

export default function CustomerTicketDetail() {
  const { ticketId } = useParams()
  const [ticket, setTicket] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const t = await getTicketById(ticketId)
      setTicket(t)
      if (t?.aiRecommendationId) {
        const rec = getRecommendation(t.aiRecommendationId)
        setRecommendation(rec)
      }
      setLoading(false)
    }
    loadData()
  }, [ticketId])

  if (loading) return <LoadingSpinner className="py-16" />

  if (!ticket) {
    return (
      <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl">
        <h2 className="text-sm font-bold text-slate-200">Ticket Not Found</h2>
        <Link to="/customer/tickets" className="text-xs text-indigo-400 hover:underline mt-2 inline-block">
          &larr; Back to My Tickets
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link to="/customer/tickets" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors font-medium">
          <ArrowLeft size={14} /> Back to My Tickets
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Main Ticket Header & Thread */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Meta Header */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                  #{ticket.id}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                  {ticket.category}
                </span>
                <span className="text-xs text-slate-400">• {ticket.productModule || 'General'}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-xs font-extrabold uppercase px-3 py-1 rounded-full border ${STATUS_COLORS[ticket.status]}`}>
                  {STATUS_LABELS[ticket.status] || ticket.status}
                </span>
                <span className={`text-xs font-extrabold uppercase px-2.5 py-1 rounded-md border ${PRIORITY_COLORS[ticket.priority]}`}>
                  {ticket.priority?.toUpperCase()}
                </span>
              </div>
            </div>

            <div>
              <h1 className="text-lg font-bold text-white leading-snug">{ticket.subject}</h1>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed whitespace-pre-wrap bg-slate-950 p-4 rounded-xl border border-slate-800">
                {ticket.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1.5">
                <UserCheck size={14} className="text-indigo-400" />
                Assigned Support Agent: <strong className="text-slate-200">{ticket.assignedAgentName || 'Unassigned Queue'}</strong>
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px]">
                <Clock size={14} className="text-slate-500" /> Submitted {formatDate(ticket.createdAt)}
              </span>
            </div>
          </div>

          {/* Conversation Stream */}
          <ConversationThread ticketId={ticket.id} allowInternalNotes={false} />
        </div>

        {/* Right 1 Col: AI Summary & Reasoning Panel */}
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-400" /> Automated SLA Status
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your ticket is prioritized under your <strong className="text-amber-400">{ticket.customerType || 'Standard'} Tier</strong> agreement.
            </p>
          </div>

          <AIRecommendationPanel recommendation={recommendation} ticket={ticket} editable={false} />
        </div>
      </div>
    </div>
  )
}
