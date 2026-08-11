import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, Ticket } from 'lucide-react'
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Ticket className="text-indigo-400" size={22} /> My Support Tickets
          </h1>
          <p className="text-xs text-slate-400 mt-1">View and manage your active and past support requests.</p>
        </div>

        <Link
          to="/customer/tickets/new"
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20 flex items-center gap-2 transition-all"
        >
          <PlusCircle size={15} /> New Ticket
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
