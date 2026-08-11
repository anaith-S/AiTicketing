import { useEffect, useState } from 'react'
import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
} from 'lucide-react'
import {
  deleteAdminAIRule,
  getAdminAIRules,
  saveAdminAIRule,
  toggleAdminAIRule,
} from '../../services/aiService.js'
import {
  CUSTOMER_TIERS,
  PRIORITY_COLORS,
  TICKET_CATEGORIES,
  TICKET_PRIORITY,
} from '../../utils/constants.js'

export default function AIRulesPage() {
  const [rules, setRules] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({
    ruleName: '',
    description: '',
    priority: TICKET_PRIORITY.HIGH,
    category: 'Security',
    customerType: 'All',
    keywordsText: '',
    securityRisk: false,
    businessImpact: 'High',
    SLAHours: 2,
    sentiment: 'Any',
  })

  const loadRules = () => {
    const list = getAdminAIRules()
    setRules(list)
  }

  useEffect(() => {
    loadRules()
  }, [])

  const handleSave = (e) => {
    e.preventDefault()
    if (!form.ruleName.trim()) return

    const keywords = form.keywordsText
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean)

    saveAdminAIRule({
      ruleName: form.ruleName,
      description: form.description,
      priority: form.priority,
      category: form.category,
      customerType: form.customerType,
      keywords,
      securityRisk: form.securityRisk,
      businessImpact: form.businessImpact,
      SLAHours: Number(form.SLAHours) || 4,
      sentiment: form.sentiment,
    })

    setShowModal(false)
    setForm({
      ruleName: '',
      description: '',
      priority: TICKET_PRIORITY.HIGH,
      category: 'Security',
      customerType: 'All',
      keywordsText: '',
      securityRisk: false,
      businessImpact: 'High',
      SLAHours: 2,
      sentiment: 'Any',
    })
    loadRules()
  }

  const handleToggle = (id) => {
    const updated = toggleAdminAIRule(id)
    setRules(updated)
  }

  const handleDelete = (id) => {
    const updated = deleteAdminAIRule(id)
    setRules(updated)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BrainCircuit className="text-amber-400" size={22} /> Admin AI Prioritization Rules Engine
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure custom rule triggers based on customer tier, security compliance, keywords, SLA targets, and sentiment.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Plus size={16} /> Create AI Prioritization Rule
        </button>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`bg-slate-900 border rounded-2xl p-5 shadow-lg space-y-3 transition-all ${
              rule.enabled ? 'border-slate-800' : 'border-slate-800/40 opacity-50'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{rule.ruleName}</h3>
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded border ${
                      PRIORITY_COLORS[rule.priority] || 'bg-slate-800'
                    }`}
                  >
                    Set Priority: {rule.priority?.toUpperCase()}
                  </span>
                  {rule.securityRisk && (
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 flex items-center gap-1">
                      <ShieldAlert size={12} /> Security Threat
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{rule.description}</p>
              </div>

              {/* Action Toggle & Delete */}
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => handleToggle(rule.id)}
                    className="rounded bg-slate-950 border-slate-700 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{rule.enabled ? 'Enabled' : 'Disabled'}</span>
                </label>

                <button
                  onClick={() => handleDelete(rule.id)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-400 hover:text-rose-300 transition-colors"
                  title="Delete rule"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Config Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/60 text-xs">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">Customer Tier Target</span>
                <span className="font-bold text-amber-300">{rule.customerType || 'All'}</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">SLA Response Target</span>
                <span className="font-bold text-sky-300">{rule.SLAHours || 4} Hours</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">Business Impact</span>
                <span className="font-bold text-indigo-300">{rule.businessImpact || 'High'}</span>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block">Category Override</span>
                <span className="font-bold text-emerald-300">{rule.category || 'Any'}</span>
              </div>
            </div>

            {/* Keywords Pills */}
            {rule.keywords && rule.keywords.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
                <span className="text-[10px] font-semibold text-slate-500 uppercase">Trigger Keywords:</span>
                {rule.keywords.map((kw, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 text-[10px] font-mono">
                    "{kw}"
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Rule Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl text-slate-100 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <Sparkles size={18} className="text-amber-400" /> Configure New AI Prioritization Rule
              </h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white text-sm">
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Security Vulnerability Auto-Escalation"
                  value={form.ruleName}
                  onChange={(e) => setForm((f) => ({ ...f, ruleName: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Explain when this rule should trigger..."
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Priority Action</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500 capitalize"
                  >
                    {Object.values(TICKET_PRIORITY).map((p) => (
                      <option key={p} value={p}>
                        {p.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  >
                    {TICKET_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Customer Tier Scope</label>
                  <select
                    value={form.customerType}
                    onChange={(e) => setForm((f) => ({ ...f, customerType: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Customer Tiers</option>
                    {Object.values(CUSTOMER_TIERS).map((t) => (
                      <option key={t} value={t}>
                        {t} Tier Only
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Target SLA (Hours)</label>
                  <input
                    type="number"
                    min="1"
                    max="72"
                    value={form.SLAHours}
                    onChange={(e) => setForm((f) => ({ ...f, SLAHours: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Urgent Keywords (Comma Separated)
                </label>
                <input
                  type="text"
                  placeholder="unauthorized, breach, down, outage, chargeback, leak"
                  value={form.keywordsText}
                  onChange={(e) => setForm((f) => ({ ...f, keywordsText: e.target.value }))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="secRisk"
                  checked={form.securityRisk}
                  onChange={(e) => setForm((f) => ({ ...f, securityRisk: e.target.checked }))}
                  className="rounded bg-slate-950 border-slate-700 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="secRisk" className="text-slate-300 font-semibold cursor-pointer">
                  Mark as High Security & Compliance Risk
                </label>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-slate-800">
              <button
                type="submit"
                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow"
              >
                Save & Apply Rule
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 rounded-xl text-xs"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
