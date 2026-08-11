import { useEffect, useState } from 'react'
import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  Zap
} from 'lucide-react'
import {
  deleteAdminAIRule,
  getAdminAIRules,
  saveAdminAIRule,
  toggleAdminAIRule,
} from '../../services/aiService.js'
import {
  CUSTOMER_TIERS,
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
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Ordixa AI Engine Configuration</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            AI Prioritization Rules & SLA Automation
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Configure automated triggers based on customer tiers, security keywords, SLA targets, and sentiment rules.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Plus size={16} /> Create AI Rule
        </button>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {rules.map((rule) => (
          <div
            key={rule.id}
            className={`bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4 transition-all ${
              rule.enabled ? '' : 'opacity-60 bg-slate-50'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-extrabold text-slate-900">{rule.ruleName}</h3>
                  <span className="text-[10px] font-extrabold uppercase px-3 py-0.5 rounded-full bg-[#e9f8e8] text-[#1b8018] border border-[#bdf0bb]">
                    Priority: {rule.priority?.toUpperCase()}
                  </span>
                  {rule.securityRisk && (
                    <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 flex items-center gap-1">
                      <ShieldAlert size={12} /> Security Threat
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{rule.description}</p>
              </div>

              {/* Action Toggle & Delete */}
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-xs font-extrabold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => handleToggle(rule.id)}
                    className="rounded text-[#28b423] focus:ring-[#28b423] w-4 h-4"
                  />
                  <span>{rule.enabled ? 'Active' : 'Disabled'}</span>
                </label>

                <button
                  onClick={() => handleDelete(rule.id)}
                  className="p-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors"
                  title="Delete rule"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Config Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
              <div className="bg-[#f2f4f2] p-3 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-0.5">Target Tier</span>
                <span className="font-extrabold text-slate-900">{rule.customerType || 'All'} Scope</span>
              </div>

              <div className="bg-[#f2f4f2] p-3 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-0.5">SLA Response</span>
                <span className="font-extrabold text-blue-700">{rule.SLAHours || 4} Hours</span>
              </div>

              <div className="bg-[#f2f4f2] p-3 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-0.5">Business Impact</span>
                <span className="font-extrabold text-indigo-700">{rule.businessImpact || 'High'}</span>
              </div>

              <div className="bg-[#f2f4f2] p-3 rounded-2xl">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase block mb-0.5">Category</span>
                <span className="font-extrabold text-[#1b8018]">{rule.category || 'Any'}</span>
              </div>
            </div>

            {/* Keywords Pills */}
            {rule.keywords && rule.keywords.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase">Trigger Keywords:</span>
                {rule.keywords.map((kw, idx) => (
                  <span key={idx} className="px-2.5 py-0.5 rounded-full bg-[#e9f8e8] text-[#1b8018] text-[10px] font-mono font-bold">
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
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white border border-[#e4ebe4] rounded-3xl w-full max-w-lg p-6 space-y-4 shadow-ordixa-lg text-slate-800 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <Sparkles size={18} className="text-[#28b423]" /> Create AI Prioritization Rule
              </h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-900 text-sm font-bold">
                ✕
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-extrabold mb-1">Rule Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Critical Outage Auto-Escalation"
                  value={form.ruleName}
                  onChange={(e) => setForm((f) => ({ ...f, ruleName: e.target.value }))}
                  className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-extrabold mb-1">Description</label>
                <input
                  type="text"
                  placeholder="Explain when this rule should trigger..."
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Priority Action</label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))}
                    className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] capitalize font-medium"
                  >
                    {Object.values(TICKET_PRIORITY).map((p) => (
                      <option key={p} value={p}>
                        {p.toUpperCase()}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-extrabold mb-1">Category Target</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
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
                  <label className="block text-slate-700 font-extrabold mb-1">Customer Tier</label>
                  <select
                    value={form.customerType}
                    onChange={(e) => setForm((f) => ({ ...f, customerType: e.target.value }))}
                    className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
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
                  <label className="block text-slate-700 font-extrabold mb-1">SLA Target (Hours)</label>
                  <input
                    type="number"
                    min="1"
                    max="72"
                    value={form.SLAHours}
                    onChange={(e) => setForm((f) => ({ ...f, SLAHours: e.target.value }))}
                    className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-extrabold mb-1">
                  Urgent Keywords (Comma Separated)
                </label>
                <input
                  type="text"
                  placeholder="unauthorized, breach, outage, chargeback"
                  value={form.keywordsText}
                  onChange={(e) => setForm((f) => ({ ...f, keywordsText: e.target.value }))}
                  className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="secRisk"
                  checked={form.securityRisk}
                  onChange={(e) => setForm((f) => ({ ...f, securityRisk: e.target.checked }))}
                  className="rounded text-[#28b423] focus:ring-[#28b423] w-4 h-4"
                />
                <label htmlFor="secRisk" className="text-slate-800 font-extrabold cursor-pointer">
                  Mark as Critical Security & Compliance Threat
                </label>
              </div>
            </div>

            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <button
                type="submit"
                className="flex-1 bg-[#28b423] hover:bg-[#229e1e] text-white font-extrabold py-3 rounded-full text-xs transition-all shadow-ordixa-green"
              >
                Save Rule Action
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-700 font-extrabold py-3 rounded-full text-xs"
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
