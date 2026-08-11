import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, ShieldAlert, Sparkles, UserCheck, Zap } from 'lucide-react'
import { getTicketById } from '../../services/ticketService.js'
import { getRecommendation } from '../../services/aiService.js'
import ConversationThread from '../../components/tickets/ConversationThread.jsx'
import AIRecommendationPanel from '../../components/tickets/AIRecommendationPanel.jsx'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { STATUS_LABELS } from '../../utils/constants.js'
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

  if (loading) return <LoadingSpinner className="py-20" />

  if (!ticket) {
    return (
      <div className="p-12 text-center bg-white border border-[#e4ebe4] rounded-3xl shadow-ordixa space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">Ticket Not Found</h2>
        <Link to="/customer/tickets" className="text-xs font-bold text-[#28b423] hover:underline block">
          &larr; Back to My Tickets
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link to="/customer/tickets" className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-extrabold transition-colors">
          <ArrowLeft size={15} /> Back to My Tickets
        </Link>
        <Link
          to={`/customer/tickets/${ticketId}/info`}
          className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-800 hover:bg-[#f2f4f2] text-xs font-extrabold shadow-sm flex items-center gap-1.5 transition-all"
        >
          <span>View Full Ticket Info</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Ticket Header & Thread */}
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
                <span className="text-xs text-slate-500 font-medium">• {ticket.productModule || 'General'}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018]">
                  {STATUS_LABELS[ticket.status] || ticket.status}
                </span>
                <span className="text-xs font-black uppercase px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                  {ticket.priority?.toUpperCase()}
                </span>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-black text-slate-900 leading-snug">{ticket.subject}</h1>
              <div className="mt-3 text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-wrap bg-[#f2f4f2] p-4 rounded-2xl border border-slate-200">
                {ticket.description}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-1 font-medium">
              <span className="flex items-center gap-1.5">
                <UserCheck size={15} className="text-[#28b423]" />
                Assigned Support Agent: <strong className="text-slate-900 font-extrabold">{ticket.assignedAgentName || 'Unassigned Queue'}</strong>
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <Clock size={14} /> Submitted {formatDate(ticket.createdAt)}
              </span>
            </div>
          </div>

          <ConversationThread ticketId={ticket.id} allowInternalNotes={false} />
        </div>

        {/* AI Summary Panel */}
        <div className="space-y-4">
          <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa space-y-2">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Zap size={16} className="text-[#28b423] fill-[#28b423]" /> Automated SLA Tracking
            </h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Your ticket is prioritized under your <strong className="text-[#28b423] font-extrabold">{ticket.customerType || 'Standard'} Plan</strong> SLA agreement.
            </p>
          </div>

          <AIRecommendationPanel recommendation={recommendation} ticket={ticket} editable={false} />
        </div>
      </div>
    </div>
  )
}
