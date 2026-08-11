import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Bot, CheckCircle, HelpCircle, PlusCircle, Sparkles } from 'lucide-react'
import { createTicket } from '../../services/ticketService.js'
import { useAuth } from '../../hooks/useAuth.js'
import { PRODUCT_MODULES, TICKET_CATEGORIES } from '../../utils/constants.js'

export default function CreateTicket() {
  const { user, customerType } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    subject: '',
    description: '',
    category: 'Technical',
    productModule: 'General Inquiry',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!form.subject.trim()) newErrors.subject = 'Subject is required'
    if (!form.description.trim()) newErrors.description = 'Please provide details about your issue'

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    setSubmitting(true)
    try {
      const ticketId = await createTicket({
        customerId: user?.uid || 'customer-anonymous',
        customerName: user?.displayName || 'Customer',
        customerEmail: user?.email || 'customer@example.com',
        customerType: customerType || 'Free',
        ...form,
      })

      navigate(`/customer/tickets/${ticketId}`)
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <PlusCircle className="text-indigo-400" size={22} /> Submit New Support Ticket
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Our AI assistant and engineering team will analyze your request and apply your SLA targets.
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300 flex items-center gap-2">
          <span>Account Tier:</span>
          <span className="font-bold text-amber-400 uppercase">{customerType} Tier</span>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        {/* Subject */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Ticket Subject / Summary <span className="text-rose-400">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Unauthorized login alert on production server or Duplicate invoice charge"
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
          />
          {errors.subject && <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.subject}</p>}
        </div>

        {/* Category & Product Module Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              {TICKET_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Affected Product / Module
            </label>
            <select
              value={form.productModule}
              onChange={(e) => setForm((f) => ({ ...f, productModule: e.target.value }))}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500"
            >
              {PRODUCT_MODULES.map((mod) => (
                <option key={mod} value={mod}>
                  {mod}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
            Detailed Issue Description <span className="text-rose-400">*</span>
          </label>
          <textarea
            rows={6}
            placeholder="Please describe what happened, steps to reproduce, timestamps, or exact error messages..."
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-xl bg-slate-950 border border-slate-800 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all resize-none leading-relaxed"
          />
          {errors.description && <p className="text-xs text-rose-400 mt-1.5 font-medium">{errors.description}</p>}
        </div>

        {/* AI Tip Callout Box */}
        <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-start gap-3 text-xs text-indigo-200">
          <Bot size={20} className="text-indigo-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-indigo-300 block">AI Automated SLA & Priority Assessment</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              When submitted, our AI engine automatically reviews your ticket description against your {customerType} Tier rules and security compliance thresholds to calculate your response SLA target.
            </p>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/customer/tickets')}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Sparkles size={16} />
            {submitting ? 'Analyzing & Submitting...' : 'Submit Support Ticket'}
          </button>
        </div>
      </form>
    </div>
  )
}
