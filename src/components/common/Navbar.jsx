import { Bot, ChevronDown, LogOut, Shield, Sparkles, User, UserCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'

export default function Navbar() {
  const { user, role, switchDemoUser, demoUsers, logout } = useAuth()
  const [showRoleMenu, setShowRoleMenu] = useState(false)
  const navigate = useNavigate()

  const handleRoleSelect = (demoUid) => {
    switchDemoUser(demoUid)
    setShowRoleMenu(false)
    const targetUser = demoUsers.find((u) => u.uid === demoUid)
    if (targetUser?.role === 'admin') navigate('/admin')
    else if (targetUser?.role === 'agent') navigate('/agent')
    else navigate('/customer')
  }

  const roleColorMap = {
    admin: 'bg-rose-100 text-rose-800 border-rose-300',
    agent: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    customer: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  }

  return (
    <header className="sticky top-0 z-30 h-16 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white px-4 md:px-8 flex items-center justify-between shadow-md">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
          <div className="h-full w-full bg-slate-900 rounded-[10px] flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              AutoTicket AI
            </span>
            <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              v1.0 Pro
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">AI-Powered Support Desk & Rule Engine</p>
        </div>
      </div>

      {/* Demo Persona Quick Switcher & User Profile */}
      <div className="flex items-center gap-4">
        {/* Quick Demo Selector */}
        <div className="relative">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-xs font-medium transition-all shadow-inner"
            title="Switch demo user persona"
          >
            <Bot className="h-4 w-4 text-indigo-400" />
            <span className="hidden md:inline text-slate-300">Switch Role:</span>
            <span className="font-semibold text-white">{user?.displayName?.split(' ')[0] || 'User'}</span>
            <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded border font-semibold ${roleColorMap[role] || 'bg-slate-700'}`}>
              {role}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 ml-1" />
          </button>

          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-2 border-b border-slate-800">
                <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Demo User Personas</p>
                <p className="text-[11px] text-slate-400">Select any role to test perspectives instantly:</p>
              </div>
              <div className="py-1">
                {demoUsers.map((u) => (
                  <button
                    key={u.uid}
                    onClick={() => handleRoleSelect(u.uid)}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between text-xs hover:bg-slate-800 transition-colors ${
                      user?.uid === u.uid ? 'bg-indigo-950/60 text-indigo-300 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img src={u.avatar} alt="" className="w-6 h-6 rounded-full object-cover border border-slate-700" />
                      <div>
                        <div className="font-medium text-slate-200">{u.displayName}</div>
                        <div className="text-[10px] text-slate-400">{u.email}</div>
                      </div>
                    </div>
                    <span
                      className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold border ${
                        roleColorMap[u.role] || 'bg-slate-700'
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

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'}
            alt=""
            className="w-8 h-8 rounded-full border border-indigo-500/50 object-cover shadow"
          />
          <div className="hidden lg:block text-left">
            <div className="text-xs font-medium text-slate-200">{user?.displayName}</div>
            <div className="text-[10px] text-slate-400 flex items-center gap-1">
              {user?.customerType !== 'N/A' && (
                <span className="text-amber-400 font-semibold">{user?.customerType} Tier</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
