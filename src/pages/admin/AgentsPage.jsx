import { useEffect, useState } from 'react'
import { CheckCircle2, Shield, UserCheck, Users } from 'lucide-react'
import { DEMO_USERS, ROLES } from '../../utils/constants.js'
import { getStoredTickets } from '../../services/ticketService.js'

export default function AgentsPage() {
  const [agents, setAgents] = useState([])

  useEffect(() => {
    const tickets = getStoredTickets()
    const staff = DEMO_USERS.filter((u) => u.role === ROLES.AGENT || u.role === ROLES.ADMIN)

    const agentMetrics = staff.map((member) => {
      const assigned = tickets.filter((t) => t.assignedAgentId === member.uid)
      const resolved = assigned.filter((t) => t.status === 'resolved' || t.status === 'closed')
      return {
        ...member,
        assignedCount: assigned.length,
        resolvedCount: resolved.length,
      }
    })

    setAgents(agentMetrics)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Users className="text-indigo-400" size={22} /> Support Team & Agent Workload
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Monitor support agent assignments, active queue workloads, and resolution rates.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {agents.map((agent) => (
          <div key={agent.uid} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={agent.avatar} alt="" className="w-10 h-10 rounded-full border border-slate-700 object-cover" />
                <div>
                  <h3 className="font-bold text-sm text-white">{agent.displayName}</h3>
                  <p className="text-xs text-slate-400">{agent.email}</p>
                </div>
              </div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                {agent.role}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">Active Assigned</span>
                <span className="text-lg font-black text-white">{agent.assignedCount}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">Resolved Tickets</span>
                <span className="text-lg font-black text-emerald-400">{agent.resolvedCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
