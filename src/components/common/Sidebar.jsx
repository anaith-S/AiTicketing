import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  Bot,
  BrainCircuit,
  Clock,
  Inbox,
  LayoutDashboard,
  PlusCircle,
  ShieldAlert,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react'
import { useRole } from '../../hooks/useRole.js'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
    isActive
      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-500/25 font-semibold'
      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
  }`

export default function Sidebar() {
  const { isCustomer, isAgent, isAdmin, role } = useRole()

  return (
    <aside className="w-64 shrink-0 bg-slate-900 border-r border-slate-800/80 p-4 hidden md:flex md:flex-col justify-between select-none">
      <div className="space-y-6">
        {/* Role Portal Header */}
        <div className="px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              {role} Workspace
            </span>
          </div>
          <span className="text-[10px] text-indigo-400 font-mono">Live</span>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-1">
          {/* CUSTOMER LINKS */}
          {isCustomer && (
            <>
              <div className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Customer Portal
              </div>
              <NavLink to="/customer" end className={linkClass}>
                <LayoutDashboard size={16} /> Overview Dashboard
              </NavLink>
              <NavLink to="/customer/tickets/new" className={linkClass}>
                <PlusCircle size={16} /> Create Support Ticket
              </NavLink>
              <NavLink to="/customer/tickets" className={linkClass}>
                <Ticket size={16} /> My Support Tickets
              </NavLink>
            </>
          )}

          {/* AGENT LINKS */}
          {isAgent && (
            <>
              <div className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Support Agent Workspace
              </div>
              <NavLink to="/agent" end className={linkClass}>
                <LayoutDashboard size={16} /> Agent Dashboard
              </NavLink>
              <NavLink to="/agent/tickets" className={linkClass}>
                <Inbox size={16} /> Ticket Queue
              </NavLink>
            </>
          )}

          {/* ADMIN LINKS */}
          {isAdmin && (
            <>
              <div className="px-3 text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                System Administration
              </div>
              <NavLink to="/admin" end className={linkClass}>
                <LayoutDashboard size={16} /> Admin Command Center
              </NavLink>
              <NavLink to="/admin/tickets" className={linkClass}>
                <Ticket size={16} /> All Tickets Queue
              </NavLink>
              <NavLink to="/admin/ai-rules" className={linkClass}>
                <BrainCircuit size={16} className="text-amber-400" /> AI Prioritization Rules
              </NavLink>
              <NavLink to="/admin/agents" className={linkClass}>
                <Users size={16} /> Team & Agents
              </NavLink>
              <NavLink to="/admin/analytics" className={linkClass}>
                <BarChart3 size={16} /> Metrics & Analytics
              </NavLink>
            </>
          )}
        </nav>
      </div>

      {/* AI Features Callout Box in Sidebar Footer */}
      <div className="p-3.5 rounded-xl bg-gradient-to-br from-indigo-950/80 to-slate-900 border border-indigo-500/30 text-xs">
        <div className="flex items-center gap-2 text-indigo-300 font-semibold mb-1">
          <Sparkles size={14} className="text-indigo-400" /> AI Engine Active
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Automated classification, SLA priority engine & reply assistant running server-side.
        </p>
      </div>
    </aside>
  )
}
