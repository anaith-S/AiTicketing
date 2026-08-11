import { useEffect, useState } from 'react'
import { CheckCircle2, Shield, UserCheck, Users, Zap } from 'lucide-react'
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
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Support Operations</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Support Team & Agent Directory
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Monitor agent ticket assignments, queue workload distribution, and resolution performance.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {agents.map((agent) => (
          <div key={agent.uid} className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <img src={agent.avatar} alt="" className="w-12 h-12 rounded-2xl border-2 border-[#28b423] object-cover shadow-sm" />
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">{agent.displayName}</h3>
                  <p className="text-xs text-slate-500 font-medium">{agent.email}</p>
                </div>
              </div>
              <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] border border-[#bdf0bb]">
                {agent.role}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
              <div className="bg-[#f2f4f2] p-3.5 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-1">Active Queue</span>
                <span className="text-xl font-black text-slate-900">{agent.assignedCount}</span>
              </div>
              <div className="bg-[#f2f4f2] p-3.5 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-1">Resolved</span>
                <span className="text-xl font-black text-[#28b423]">{agent.resolvedCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
