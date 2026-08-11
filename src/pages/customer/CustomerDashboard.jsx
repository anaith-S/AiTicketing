import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, PlusCircle, ShieldAlert, Sparkles, Ticket } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
import { listTickets } from '../../services/ticketService.js'
import TicketList from '../../components/tickets/TicketList.jsx'

export default function CustomerDashboard() {
  const { user, customerType } = useAuth()
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const res = await listTickets({ role: 'customer', uid: user?.uid, pageSize: 5 })
      setTickets(res.tickets || [])
      setLoading(false)
    }
    loadData()
  }, [user?.uid])

  const openCount = tickets.filter((t) => t.status === 'open' || t.status === 'in_progress').length
  const criticalCount = tickets.filter((t) => t.priority === 'critical').length
  const resolvedCount = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Customer Support Portal
          </div>
          <h1 className="text-xl font-bold text-white">Welcome back, {user?.displayName}!</h1>
          <p className="text-xs text-slate-400">
            Account Plan: <strong className="text-amber-400">{customerType} Tier</strong> • Track support requests & real-time updates.
          </p>
        </div>

        <Link
          to="/customer/tickets/new"
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all shrink-0 self-start md:self-auto"
        >
          <PlusCircle size={16} /> Create Support Ticket
        </Link>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">
            <Ticket size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Total Tickets</div>
            <div className="text-xl font-bold text-white">{tickets.length}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold">
            <Clock size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Active / Open</div>
            <div className="text-xl font-bold text-sky-400">{openCount}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
            <ShieldAlert size={20} />
          </div>
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Critical SLA</div>
            <div className="text-xl font-bold text-red-400">{criticalCount}</div>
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

      {/* Recent Tickets Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-200">Your Recent Tickets</h2>
          <Link to="/customer/tickets" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold">
            View All Tickets &rarr;
          </Link>
        </div>

        <TicketList tickets={tickets} loading={loading} basePath="/customer/tickets" />
      </div>
    </div>
  )
}
