import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bot, Lock, Mail, Sparkles, UserCheck } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'

export default function Login() {
  const { switchDemoUser, demoUsers } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleDemoLogin = (uid) => {
    switchDemoUser(uid)
    const target = demoUsers.find((u) => u.uid === uid)
    if (target?.role === 'admin') navigate('/admin')
    else if (target?.role === 'agent') navigate('/agent')
    else navigate('/customer')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    // Default to admin or customer
    handleDemoLogin('admin-lead-01')
    setSubmitting(false)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white">Sign in to Support Portal</h2>
        <p className="text-xs text-slate-400">Access customer tickets, agent queue, or admin settings</p>
      </div>

      {/* Quick Demo Persona Switcher Cards */}
      <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} /> 1-Click Instant Demo Login
        </div>
        <p className="text-[11px] text-slate-400">Click any persona to log in immediately as that role:</p>

        <div className="grid grid-cols-1 gap-2">
          {demoUsers.map((u) => (
            <button
              key={u.uid}
              onClick={() => handleDemoLogin(u.uid)}
              className="w-full bg-slate-900 hover:bg-indigo-900/40 border border-slate-800 hover:border-indigo-500/50 rounded-xl p-2.5 text-left flex items-center justify-between text-xs transition-all"
            >
              <div className="flex items-center gap-2.5">
                <img src={u.avatar} alt="" className="w-7 h-7 rounded-full object-cover border border-slate-700" />
                <div>
                  <div className="font-bold text-slate-200">{u.displayName}</div>
                  <div className="text-[10px] text-slate-400">{u.email}</div>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                Log in as {u.role}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-slate-800"></div>
        <span className="flex-shrink mx-4 text-[10px] uppercase font-mono text-slate-500">Or email & password</span>
        <div className="flex-grow border-t border-slate-800"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin.lead@company.com"
              className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-4 w-4" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-2.5 text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
        >
          Sign in to Platform
        </button>

        <p className="text-xs text-center text-slate-400">
          Need a customer account?{' '}
          <Link to="/register" className="text-indigo-400 font-semibold hover:underline">
            Register Here
          </Link>
        </p>
      </form>
    </div>
  )
}
