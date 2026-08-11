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
  Zap,
  CheckCircle2,
  TrendingUp,
  Sliders,
  LifeBuoy
} from 'lucide-react'
import { useRole } from '../../hooks/useRole.js'

export default function Sidebar() {
  const { isCustomer, isAgent, isAdmin, role } = useRole()

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between px-4 py-3 rounded-full text-xs font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-[#28b423] text-white shadow-lg shadow-[#28b423]/25'
        : 'text-slate-400 hover:text-white hover:bg-[#202520]'
    }`

  return (
    <aside className="w-64 shrink-0 bg-[#151815] text-slate-200 border-r border-[#262d26] p-5 hidden md:flex md:flex-col justify-between select-none dark-scrollbar overflow-y-auto">
      <div className="space-y-6">
        {/* Ordixa Logo Brand Header */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="h-9 w-9 rounded-xl bg-[#28b423] flex items-center justify-center text-white shadow-md shadow-[#28b423]/30">
            <Zap className="h-5 w-5 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-white tracking-tight">Ordixa</span>
              <span className="text-[9px] uppercase font-extrabold bg-[#28b423]/20 text-[#28b423] px-1.5 py-0.5 rounded-md border border-[#28b423]/30">
                Desk
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Sales & Support Analytics</p>
          </div>
        </div>

        {/* User Role Pill */}
        <div className="px-3.5 py-2 rounded-xl bg-[#1e231e] border border-[#2c342c] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#28b423] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#28b423]"></span>
            </span>
            <span className="text-[11px] font-bold text-slate-200 capitalize">
              {role} Workspace
            </span>
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#28b423]/20 text-[#28b423]">
            Active
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-4">
          {/* CUSTOMER LINKS */}
          {isCustomer && (
            <div className="space-y-1">
              <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest px-3">
                Customer Portal
              </div>
              <NavLink to="/customer" end className={linkClass}>
                <div className="flex items-center gap-3">
                  <LayoutDashboard size={17} /> <span>Overview</span>
                </div>
              </NavLink>
              <NavLink to="/customer/tickets/new" className={linkClass}>
                <div className="flex items-center gap-3">
                  <PlusCircle size={17} /> <span>New Support Ticket</span>
                </div>
              </NavLink>
              <NavLink to="/customer/tickets" className={linkClass}>
                <div className="flex items-center gap-3">
                  <Ticket size={17} /> <span>My Tickets</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#28b423]/20 text-[#28b423] font-bold">
                  3
                </span>
              </NavLink>
            </div>
          )}

          {/* AGENT LINKS */}
          {isAgent && (
            <div className="space-y-1">
              <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest px-3">
                Agent Workspace
              </div>
              <NavLink to="/agent" end className={linkClass}>
                <div className="flex items-center gap-3">
                  <LayoutDashboard size={17} /> <span>Agent Dashboard</span>
                </div>
              </NavLink>
              <NavLink to="/agent/tickets" className={linkClass}>
                <div className="flex items-center gap-3">
                  <Inbox size={17} /> <span>Ticket Queue</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#28b423]/20 text-[#28b423] font-bold">
                  12
                </span>
              </NavLink>
            </div>
          )}

          {/* ADMIN LINKS */}
          {isAdmin && (
            <div className="space-y-1">
              <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest px-3">
                Analytics & Mgmt
              </div>
              <NavLink to="/admin" end className={linkClass}>
                <div className="flex items-center gap-3">
                  <LayoutDashboard size={17} /> <span>Command Center</span>
                </div>
              </NavLink>
              <NavLink to="/admin/tickets" className={linkClass}>
                <div className="flex items-center gap-3">
                  <Ticket size={17} /> <span>All Tickets Matrix</span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#28b423]/20 text-[#28b423] font-bold">
                  28
                </span>
              </NavLink>
              <NavLink to="/admin/ai-rules" className={linkClass}>
                <div className="flex items-center gap-3">
                  <BrainCircuit size={17} className="text-[#a3e635]" /> <span>AI Rules Engine</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-[#a3e635]/20 text-[#a3e635] font-extrabold">
                  AI
                </span>
              </NavLink>
              <NavLink to="/admin/agents" className={linkClass}>
                <div className="flex items-center gap-3">
                  <Users size={17} /> <span>Team & Agents</span>
                </div>
              </NavLink>
              <NavLink to="/admin/analytics" className={linkClass}>
                <div className="flex items-center gap-3">
                  <BarChart3 size={17} /> <span>Sales Analytics</span>
                </div>
              </NavLink>
            </div>
          )}
        </nav>
      </div>

    </aside>
  )
}
