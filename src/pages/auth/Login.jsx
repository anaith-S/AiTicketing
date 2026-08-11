import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bot, Lock, Mail, Sparkles, UserCheck, Zap } from 'lucide-react'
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
    handleDemoLogin('admin-lead-01')
    setSubmitting(false)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-lg font-extrabold text-slate-900">Sign in to Support Workspace</h2>
        <p className="text-xs text-slate-500 font-medium">Access customer tickets, agent queue, or admin settings</p>
      </div>

      {/* Persona Switcher */}
      <div className="p-4 rounded-2xl bg-[#e9f8e8] border border-[#bdf0bb] space-y-3">
        <div className="flex items-center gap-2 text-[#1b8018] text-xs font-black uppercase tracking-wider">
          <Zap size={14} className="fill-[#1b8018]" /> Instant Demo Persona Switcher
        </div>
        <p className="text-[11px] text-slate-600 font-medium">Select a demo persona to switch roles instantly:</p>

        <div className="grid grid-cols-1 gap-2">
          {demoUsers.map((u) => (
            <button
              key={u.uid}
              onClick={() => handleDemoLogin(u.uid)}
              className="w-full bg-white hover:bg-[#eaeeea] border border-slate-200 rounded-xl p-2.5 text-left flex items-center justify-between text-xs transition-all shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <img src={u.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-[#28b423]" />
                <div>
                  <div className="font-extrabold text-slate-900">{u.displayName}</div>
                  <div className="text-[10px] text-slate-500 font-medium">{u.email}</div>
                </div>
              </div>
              <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-[#28b423] text-white">
                {u.role}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-slate-200"></div>
        <span className="flex-shrink mx-4 text-[10px] uppercase font-bold text-slate-400">Or email & password</span>
        <div className="flex-grow border-t border-slate-200"></div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1">Email address</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin.lead@ordixa.com"
              className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1">Password</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white font-medium"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#28b423] hover:bg-[#229e1e] text-white rounded-full py-3 text-xs font-extrabold shadow-ordixa-green transition-all"
        >
          Sign in to Platform
        </button>

        <p className="text-xs text-center text-slate-500 font-medium">
          Need a customer account?{' '}
          <Link to="/register" className="text-[#28b423] font-bold hover:underline">
            Register Here
          </Link>
        </p>
      </form>
    </div>
  )
}
