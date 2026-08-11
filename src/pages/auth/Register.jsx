import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'

export default function Register() {
  const { switchDemoUser } = useAuth()
  const [form, setForm] = useState({ displayName: '', email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    switchDemoUser('customer-free-03')
    navigate('/customer')
    setSubmitting(false)
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-lg font-extrabold text-slate-900">Create Customer Account</h2>
        <p className="text-xs text-slate-500 font-medium">Register to open support tickets and track resolution status</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1">Full name</label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              required
              value={form.displayName}
              onChange={(e) => setForm((f) => ({ ...f, displayName: e.target.value }))}
              placeholder="Jane Doe"
              className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-slate-700 mb-1">Work Email</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="jane@company.com"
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
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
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
          {submitting ? 'Creating Account...' : 'Register Customer Account'}
        </button>

        <p className="text-xs text-center text-slate-500 font-medium">
          Already registered?{' '}
          <Link to="/login" className="text-[#28b423] font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}
