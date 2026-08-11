import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock, ShieldAlert, Sparkles, UserCheck, Zap } from 'lucide-react'
import { assignTicket, getTicketById, updateTicketStatus } from '../../services/ticketService.js'
import { getRecommendation } from '../../services/aiService.js'
import ConversationThread from '../../components/tickets/ConversationThread.jsx'
import AIRecommendationPanel from '../../components/tickets/AIRecommendationPanel.jsx'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { STATUS_LABELS, TICKET_STATUS } from '../../utils/constants.js'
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

  if (loading) return <LoadingSpinner className="py-20" />

  if (!ticket) {
    return (
      <div className="p-12 text-center bg-white border border-[#e4ebe4] rounded-3xl shadow-ordixa space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Ticket Not Found</h2>
        <Link to="/agent/tickets" className="text-xs font-bold text-[#28b423] hover:underline block">
          &larr; Back to Agent Work Queue
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link to="/agent/tickets" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-extrabold transition-colors">
          <ArrowLeft size={15} /> Back to Agent Workspace
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to={`/agent/tickets/${ticketId}/info`}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-800 hover:bg-[#f2f4f2] text-xs font-extrabold shadow-sm flex items-center gap-1.5 transition-all"
          >
            <span>View Full Ticket Info</span>
          </Link>

          {ticket.assignedAgentId !== user?.uid && (
            <button
              onClick={handleSelfAssign}
              className="px-4 py-2 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-1.5 transition-all"
            >
              <UserCheck size={14} /> Claim Ticket
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-slate-700 bg-[#f2f4f2] px-3 py-1 rounded-full">
                  #{ticket.id}
                </span>
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] border border-[#bdf0bb]">
                  {ticket.category}
                </span>
                <span className="text-xs text-slate-500 font-medium">• {ticket.customerType || 'Free'} Plan</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                  {ticket.priority?.toUpperCase()}
                </span>
                <select
                  value={ticket.status}
                  onChange={handleStatusChange}
                  className="text-xs font-extrabold uppercase rounded-full px-3.5 py-1.5 border border-slate-200 bg-[#f2f4f2] text-slate-900 focus:outline-none cursor-pointer"
                >
                  {Object.values(TICKET_STATUS).map((s) => (
                    <option key={s} value={s} className="capitalize">
                      {STATUS_LABELS[s] || s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-black text-slate-900 leading-snug">{ticket.subject}</h1>
              <div className="mt-3 text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-wrap bg-[#f2f4f2] p-4 rounded-2xl border border-slate-200">
                {ticket.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-1 font-medium">
              <div>
                Requester: <strong className="text-slate-900 font-extrabold">{ticket.customerName || ticket.customerEmail}</strong> ({ticket.customerEmail})
              </div>
              <div className="font-mono text-[11px] text-slate-400">
                Created {formatDate(ticket.createdAt)}
              </div>
            </div>
          </div>

          <ConversationThread ticketId={ticket.id} allowInternalNotes={true} initialReply={replyDraft} />
        </div>

        {/* AI Recommendations */}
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
