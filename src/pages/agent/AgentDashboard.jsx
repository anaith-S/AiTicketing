import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Clock, Inbox, ShieldAlert, Sparkles, Ticket } from 'lucide-react'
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
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Agent Command Center
          </div>
          <h1 className="text-xl font-bold text-white">Support Agent: {user?.displayName}</h1>
          <p className="text-xs text-slate-400">
            Review assigned tickets, evaluate AI suggested replies & reasoning, and manage SLA targets.
          </p>
        </div>

        <Link
          to="/agent/tickets"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all shrink-0 self-start md:self-auto"
        >
          <Inbox size={16} /> Open Queue Workspace
        </Link>
      </div>

      {/* Critical SLA Alert Banner */}
      {criticalList.length > 0 && (
        <div className="p-4 rounded-2xl bg-red-950/80 border-2 border-red-500/60 shadow-lg shadow-red-950/40 flex items-center justify-between gap-4 animate-in fade-in">
          <div className="flex items-center gap-3">
            <ShieldAlert className="text-red-400 animate-pulse shrink-0" size={24} />
            <div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                CRITICAL SLA ALERT ({criticalList.length} Tickets Need Urgent Action)
              </h3>
              <p className="text-xs text-red-200 mt-0.5">
                AI detected critical security threats or outage events. Immediate response required within 1-hour SLA target.
              </p>
            </div>
          </div>
          <Link
            to={`/agent/tickets/${criticalList[0].id}`}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shrink-0 transition-all shadow"
          >
            Review Critical Ticket
          </Link>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
            <Ticket size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Assigned Queue</div>
            <div className="text-xl font-bold text-white">{tickets.length}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
            <ShieldAlert size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Critical Priority</div>
            <div className="text-xl font-bold text-red-400">{criticalList.length}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Resolved</div>
            <div className="text-xl font-bold text-emerald-400">{resolvedCount}</div>
          </div>
        </div>
      </div>

      {/* Assigned Ticket Queue List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-200">Recently Assigned Work Queue</h2>
          <Link to="/agent/tickets" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">
            View All Queue &rarr;
          </Link>
        </div>

        <TicketList tickets={tickets} loading={loading} basePath="/agent/tickets" />
      </div>
    </div>
  )
}
