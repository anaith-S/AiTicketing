import { useEffect, useState } from 'react'
import { Ticket } from 'lucide-react'
import { listTickets } from '../../services/ticketService.js'
import TicketFilters from '../../components/tickets/TicketFilters.jsx'
import TicketList from '../../components/tickets/TicketList.jsx'

export default function AllTickets() {
  const [filters, setFilters] = useState({ search: '', status: '', priority: '', category: '' })
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const res = await listTickets({
        role: 'admin',
        status: filters.status,
        category: filters.category,
        priority: filters.priority,
        searchQuery: filters.search,
        page,
        pageSize: 8,
      })
      setTickets(res.tickets || [])
      setTotalPages(res.totalPages || 1)
      setLoading(false)
    }
    loadData()
  }, [filters, page])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Ticket className="text-indigo-400" size={22} /> All Tickets Management
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Global ticketing view for admins. Monitor all incoming support tickets across departments and agents.
        </p>
      </div>

      <TicketFilters filters={filters} onChange={(f) => { setFilters(f); setPage(1) }} />

      <TicketList
        tickets={tickets}
        loading={loading}
        basePath="/admin/tickets"
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}
