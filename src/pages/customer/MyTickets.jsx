import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Ticket, Zap } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
import { listTickets } from '../../services/ticketService.js'
import TicketFilters from '../../components/tickets/TicketFilters.jsx'
import TicketList from '../../components/tickets/TicketList.jsx'

export default function MyTickets() {
  const { user } = useAuth()
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', category: '' })
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const res = await listTickets({
        role: 'customer',
        uid: user?.uid,
        status: filters.status,
        category: filters.category,
        priority: filters.priority,
        searchQuery: filters.search,
        page,
        pageSize: 6,
      })
      setTickets(res.tickets || [])
      setTotalPages(res.totalPages || 1)
      setLoading(false)
    }
    loadData()
  }, [user?.uid, filters, page])

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Support Request History</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            My Support Tickets
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Review status updates, agent responses, and ticket resolution history.
          </p>
        </div>

        <Link
          to="/customer/tickets/new"
          className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all self-start sm:self-auto shrink-0"
        >
          <PlusCircle size={16} /> New Support Ticket
        </Link>
      </div>

      <TicketFilters filters={filters} onChange={(f) => { setFilters(f); setPage(1) }} />

      <TicketList
        tickets={tickets}
        loading={loading}
        basePath="/customer/tickets"
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}
