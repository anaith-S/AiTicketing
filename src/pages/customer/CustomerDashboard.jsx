import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, PlusCircle, ShieldAlert, Sparkles, Ticket, Zap } from 'lucide-react'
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
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Customer Portal</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Welcome back, {user?.displayName}!
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Account Tier: <strong className="text-[#28b423] font-bold">{customerType} Plan</strong> • Priority support response enabled.
          </p>
        </div>

        <Link
          to="/customer/tickets/new"
          className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all self-start sm:self-auto shrink-0"
        >
          <PlusCircle size={16} /> New Support Ticket
        </Link>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-[#e9f8e8] text-[#28b423] flex items-center justify-center font-bold">
            <Ticket size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Total Tickets</div>
            <div className="text-2xl font-black text-slate-900">{tickets.length}</div>
          </div>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Active Queue</div>
            <div className="text-2xl font-black text-amber-600">{openCount}</div>
          </div>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
            <ShieldAlert size={22} />
          </div>
          <div>
            <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">Critical Priority</div>
            <div className="text-2xl font-black text-rose-600">{criticalCount}</div>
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

      {/* Tickets List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-base font-extrabold text-slate-900">Your Recent Tickets</h2>
          <Link to="/customer/tickets" className="text-xs font-bold text-[#28b423] hover:underline">
            View All Tickets &rarr;
          </Link>
        </div>

        <TicketList tickets={tickets} loading={loading} basePath="/customer/tickets" />
      </div>
    </div>
  )
}
