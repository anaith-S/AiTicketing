import { useEffect, useState } from 'react'
import { Ticket, Zap } from 'lucide-react'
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
      {/* Header Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Master Queue Control</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Global Ticket Directory & Queue Matrix
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Monitor and filter incoming support tickets across departments, AI priority rules, and agents.
          </p>
        </div>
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
