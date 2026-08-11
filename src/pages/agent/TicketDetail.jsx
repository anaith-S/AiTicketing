import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock, ShieldAlert, Sparkles, UserCheck } from 'lucide-react'
import { assignTicket, getTicketById, updateTicketStatus } from '../../services/ticketService.js'
import { getRecommendation } from '../../services/aiService.js'
import ConversationThread from '../../components/tickets/ConversationThread.jsx'
import AIRecommendationPanel from '../../components/tickets/AIRecommendationPanel.jsx'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { PRIORITY_COLORS, STATUS_COLORS, STATUS_LABELS, TICKET_STATUS } from '../../utils/constants.js'
import { formatDate } from '../../utils/formatters.js'

export default function AgentTicketDetail() {
  const { ticketId } = useParams()
  const { user } = useAuth()
  const [ticket, setTicket] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [replyDraft, setReplyDraft] = useState('')

  const loadTicketData = async () => {
    setLoading(true)
    const t = await getTicketById(ticketId)
    setTicket(t)
    if (t?.aiRecommendationId) {
      const rec = getRecommendation(t.aiRecommendationId)
      setRecommendation(rec)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadTicketData()
  }, [ticketId])

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value
    await updateTicketStatus(ticketId, newStatus, user?.displayName || 'Agent')
    setTicket((prev) => (prev ? { ...prev, status: newStatus } : prev))
  }

  const handleSelfAssign = async () => {
    await assignTicket(ticketId, user?.uid || 'agent-tier2-01', user?.displayName || 'David Miller', user?.displayName || 'Agent')
    setTicket((prev) => (prev ? { ...prev, assignedAgentId: user?.uid, assignedAgentName: user?.displayName, status: TICKET_STATUS.IN_PROGRESS } : prev))
  }

  const handleAppliedRecommendation = async (decision, fields) => {
    if (fields) {
      setTicket((prev) => (prev ? { ...prev, ...fields } : prev))
    }
    const updatedRec = getRecommendation(ticket?.aiRecommendationId)
    if (updatedRec) setRecommendation(updatedRec)
  }

  if (loading) return <LoadingSpinner className="py-16" />

  if (!ticket) {
    return (
      <div className="p-8 text-center bg-slate-900 border border-slate-800 rounded-2xl">
        <h2 className="text-sm font-bold text-slate-200">Ticket Not Found</h2>
        <Link to="/agent/tickets" className="text-xs text-indigo-400 hover:underline mt-2 inline-block">
          &larr; Back to Queue
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Top nav */}
      <div className="flex items-center justify-between">
        <Link to="/agent/tickets" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors font-medium">
          <ArrowLeft size={14} /> Back to Agent Workspace
        </Link>

        {/* Quick Self-Assign button */}
        {ticket.assignedAgentId !== user?.uid && (
          <button
            onClick={handleSelfAssign}
            className="px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-200 text-xs font-semibold flex items-center gap-1.5"
          >
            <UserCheck size={14} /> Claim / Assign to Me
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded border border-slate-700">
                  #{ticket.id}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                  {ticket.category}
                </span>
                <span className="text-xs text-slate-400 font-semibold">• {ticket.customerType || 'Free'} Tier</span>
              </div>

              {/* Status Select dropdown & Priority pill */}
              <div className="flex items-center gap-2">
                <span className={`text-xs font-extrabold uppercase px-2.5 py-1 rounded-md border ${PRIORITY_COLORS[ticket.priority]}`}>
                  {ticket.priority?.toUpperCase()}
                </span>
                <select
                  value={ticket.status}
                  onChange={handleStatusChange}
                  className={`text-xs font-bold uppercase rounded-xl px-3 py-1.5 border focus:outline-none ${STATUS_COLORS[ticket.status]}`}
                >
                  {Object.values(TICKET_STATUS).map((s) => (
                    <option key={s} value={s} className="bg-slate-900 text-white capitalize">
                      {STATUS_LABELS[s] || s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h1 className="text-lg font-bold text-white leading-snug">{ticket.subject}</h1>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed whitespace-pre-wrap bg-slate-950 p-4 rounded-xl border border-slate-800">
                {ticket.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-1">
              <div>
                Customer: <strong className="text-slate-200">{ticket.customerName || ticket.customerEmail}</strong> ({ticket.customerEmail})
              </div>
              <div className="font-mono text-[11px]">
                Created {formatDate(ticket.createdAt)}
              </div>
            </div>
          </div>

          {/* Conversation Stream with Internal Notes enabled */}
          <ConversationThread ticketId={ticket.id} allowInternalNotes={true} initialReply={replyDraft} />
        </div>

        {/* Right AI Panel Column */}
        <div className="space-y-4">
          <AIRecommendationPanel
            recommendation={recommendation}
            ticket={ticket}
            editable={true}
            onApplied={handleAppliedRecommendation}
            onUseReply={(text) => setReplyDraft(text)}
          />
        </div>
      </div>
    </div>
  )
}
