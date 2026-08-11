import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Clock, Inbox, ShieldAlert, Sparkles, Ticket, Zap } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
import { listTickets } from '../../services/ticketService.js'
import TicketList from '../../components/tickets/TicketList.jsx'

export default function AgentDashboard() {
  const { user } = useAuth()
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const res = await listTickets({ role: 'agent', agentId: user?.uid, pageSize: 6 })
      setTickets(res.tickets || [])
      setLoading(false)
    }
    loadData()
  }, [user?.uid])

  const criticalList = tickets.filter((t) => t.priority === 'critical')
  const openCount = tickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length
  const resolvedCount = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Agent Workspace</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Support Agent: {user?.displayName}
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Manage assigned tickets, leverage AI reasoning suggestions, and monitor SLA compliance.
          </p>
        </div>

        <Link
          to="/agent/tickets"
          className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all self-start sm:self-auto shrink-0"
        >
          <Inbox size={16} /> Open Ticket Queue
        </Link>
      </div>

      {/* Critical SLA Alert Banner */}
      {criticalList.length > 0 && (
        <div className="p-5 rounded-3xl bg-rose-50 border border-rose-200 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold shrink-0">
              <ShieldAlert size={20} />
            </div>
            <div>
              <h3 className="text-xs font-black text-rose-900 uppercase tracking-wider">
                CRITICAL SLA ALERT ({criticalList.length} Ticket Requires Immediate Action)
              </h3>
              <p className="text-xs text-rose-700 font-medium mt-0.5">
                AI flagged a critical security vulnerability or system outage. Immediate 1-hour SLA target applies.
              </p>
            </div>
          </div>
          <Link
            to={`/agent/tickets/${criticalList[0].id}`}
            className="px-4 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shrink-0 transition-all shadow"
          >
            Review Critical Ticket
          </Link>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-[#e9f8e8] text-[#28b423] flex items-center justify-center font-bold">
            <Ticket size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Assigned Queue</div>
            <div className="text-2xl font-black text-slate-900">{tickets.length}</div>
          </div>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <ShieldAlert size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Critical Priority</div>
            <div className="text-2xl font-black text-rose-600">{criticalList.length}</div>
          </div>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-[#e9f8e8] text-[#1b8018] flex items-center justify-center font-bold">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Resolved</div>
            <div className="text-2xl font-black text-[#28b423]">{resolvedCount}</div>
          </div>
        </div>
      </div>

      {/* Queue List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-extrabold text-slate-900">Assigned Ticket Queue</h2>
          <Link to="/agent/tickets" className="text-xs font-bold text-[#28b423] hover:underline">
            View Complete Queue &rarr;
          </Link>
        </div>

        <TicketList tickets={tickets} loading={loading} basePath="/agent/tickets" />
      </div>
    </div>
  )
}
