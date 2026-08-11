import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Bot, CheckCircle, HelpCircle, PlusCircle, Sparkles, Zap } from 'lucide-react'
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
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Customer Intake</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Submit New Support Request
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Our AI support system will classify your request and route it to your assigned tier agent.
          </p>
        </div>
        <div className="px-3.5 py-1.5 rounded-full bg-[#e9f8e8] border border-[#bdf0bb] text-xs text-[#1b8018] flex items-center gap-2 self-start sm:self-auto font-extrabold">
          <span>Tier Scope:</span>
          <span>{customerType} Plan</span>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-[#e4ebe4] rounded-3xl p-6 sm:p-7 shadow-ordixa space-y-6">
        {/* Subject */}
        <div>
          <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">
            Ticket Subject / Summary <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Unauthorized login alert on production server or Billing charge query"
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white transition-all font-medium"
          />
          {errors.subject && <p className="text-xs text-rose-500 mt-1.5 font-extrabold">{errors.subject}</p>}
        </div>

        {/* Category & Product Module Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-[#28b423] cursor-pointer font-medium"
            >
              {TICKET_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">
              Affected Product / Module
            </label>
            <select
              value={form.productModule}
              onChange={(e) => setForm((f) => ({ ...f, productModule: e.target.value }))}
              className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 px-4 py-3 text-xs text-slate-900 focus:outline-none focus:border-[#28b423] cursor-pointer font-medium"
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
          <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-2">
            Detailed Issue Description <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={6}
            placeholder="Please describe what happened, steps to reproduce, timestamps, or exact error messages..."
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            className="w-full rounded-2xl bg-[#f2f4f2] border border-slate-200 px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#28b423] focus:bg-white transition-all resize-none leading-relaxed font-medium"
          />
          {errors.description && <p className="text-xs text-rose-500 mt-1.5 font-extrabold">{errors.description}</p>}
        </div>

        {/* AI Tip Box */}
        <div className="p-4 rounded-2xl bg-[#e9f8e8] border border-[#bdf0bb] flex items-start gap-3 text-xs text-[#1b8018]">
          <Bot size={22} className="text-[#28b423] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-extrabold text-slate-900 block">AI Automated SLA & Priority Assessment</span>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Upon submission, Ordixa AI scans your request keywords against your {customerType} Tier rules to auto-assign priority and response SLA targets.
            </p>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate('/customer/tickets')}
            className="px-5 py-2.5 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-700 text-xs font-extrabold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all disabled:opacity-50"
          >
            <Sparkles size={16} />
            {submitting ? 'Analyzing & Submitting...' : 'Submit Support Ticket'}
          </button>
        </div>
      </form>
    </div>
  )
}
