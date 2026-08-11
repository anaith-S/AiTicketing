import {
  Bell,
  Bot,
  Calendar,
  ChevronDown,
  LogOut,
  Search,
  Sparkles,
  User,
  SlidersHorizontal,
  Zap
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

export default function Navbar() {
  const { user, role, switchDemoUser, demoUsers, logout } = useAuth()
  const [showRoleMenu, setShowRoleMenu] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleRoleSelect = (demoUid) => {
    switchDemoUser(demoUid)
    setShowRoleMenu(false)
    const targetUser = demoUsers.find((u) => u.uid === demoUid)
    if (targetUser?.role === 'admin') navigate('/admin')
    else if (targetUser?.role === 'agent') navigate('/agent')
    else navigate('/customer')
  }

  const getPageTitle = () => {
    const p = location.pathname
    if (p.includes('/admin/ai-rules')) return 'AI Rules Engine & SLA Configuration'
    if (p.includes('/admin/agents')) return 'Support Team & Agent Directory'
    if (p.includes('/admin/analytics')) return 'Sales & Ticket Analytics Dashboard'
    if (p.includes('/admin/tickets')) return 'All Support Tickets Queue Matrix'
    if (p.includes('/admin')) return 'Executive Sales & Operations Command Center'
    if (p.includes('/agent/tickets')) return 'Agent Assigned Ticket Queue'
    if (p.includes('/agent')) return 'Support Agent Workspace'
    if (p.includes('/customer/tickets/new')) return 'Create New Support Ticket'
    if (p.includes('/customer/tickets')) return 'Customer Support Ticket History'
    if (p.includes('/customer')) return 'Customer Account Dashboard'
    return 'Ordixa Support & Analytics Desk'
  }

  return (
    <header className="sticky top-0 z-30 h-20 bg-white/90 backdrop-blur-md border-b border-[#e4ebe4] px-4 md:px-7 flex items-center justify-between shadow-sm">
      {/* Search Input Bar (Ordixa Style) */}
      <div className="flex items-center gap-6 flex-1 max-w-xl">
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search tickets, customers, AI rules, agents... (⌘K)"
            className="w-full bg-[#f2f4f2] hover:bg-[#eaeeea] focus:bg-white text-xs text-slate-800 placeholder-slate-400 pl-10 pr-4 py-2.5 rounded-full border border-transparent focus:border-[#28b423] focus:outline-none transition-all shadow-inner"
          />
        </div>
        <div className="hidden lg:block text-xs font-semibold text-slate-700 truncate">
          {getPageTitle()}
        </div>
      </div>

      {/* Right Controls & User Info */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Date Filter Selector (Ordixa Style Pill) */}
        <button className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] border border-[#e4ebe4] text-xs font-semibold text-slate-700 transition-all">
          <Calendar className="h-3.5 w-3.5 text-[#28b423]" />
          <span>Aug 2026 - Realtime</span>
          <ChevronDown className="h-3 w-3 text-slate-400" />
        </button>

        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-700 transition-all">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#28b423] ring-2 ring-white" />
        </button>

        {/* Demo Persona Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#151815] hover:bg-[#202520] text-white text-xs font-semibold shadow-md transition-all"
            title="Switch demo user role persona"
          >
            <Zap className="h-3.5 w-3.5 text-[#28b423] fill-[#28b423]" />
            <span className="hidden sm:inline text-slate-300">Role:</span>
            <span className="capitalize font-bold text-white">{role}</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-[#e4ebe4] rounded-2xl shadow-xl py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Demo User Switcher</p>
                <p className="text-[11px] text-slate-500">Switch persona to test workflows:</p>
              </div>
              <div className="py-1">
                {demoUsers.map((u) => (
                  <button
                    key={u.uid}
                    onClick={() => handleRoleSelect(u.uid)}
                    className={`w-full text-left px-4 py-2.5 flex items-center justify-between text-xs hover:bg-[#f2f4f2] transition-colors ${
                      user?.uid === u.uid ? 'bg-[#e9f8e8] font-bold text-[#1b8018]' : 'text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt="" className="w-7 h-7 rounded-full object-cover border border-slate-200" />
                      <div>
                        <div className="font-semibold text-slate-900">{u.displayName}</div>
                        <div className="text-[10px] text-slate-500">{u.email}</div>
                      </div>
                    </div>
                    <span
                      className={`text-[9px] uppercase px-2 py-0.5 rounded-full font-extrabold ${
                        u.role === 'admin'
                          ? 'bg-rose-100 text-rose-700'
                          : u.role === 'agent'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-[#28b423]/15 text-[#1b8018]'
                      }`}
                    >
                      {u.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt=""
            className="w-9 h-9 rounded-xl object-cover border-2 border-[#28b423] shadow-sm"
          />
          <div className="hidden xl:block text-left">
            <div className="text-xs font-bold text-slate-900">{user?.displayName}</div>
            <div className="text-[10px] text-slate-500 font-medium">{user?.email}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
