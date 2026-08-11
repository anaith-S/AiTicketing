import { useState } from 'react'
import { ArrowRight, Bot, Check, CheckCircle2, ChevronDown, ChevronUp, Copy, HelpCircle, RefreshCw, ShieldAlert, Sparkles, X, XCircle } from 'lucide-react'
import { reviewRecommendation } from '../../services/aiService.js'
import { updateTicketFields } from '../../services/ticketService.js'
import { useAuth } from '../../hooks/useAuth.js'
import { PRIORITY_COLORS, TICKET_CATEGORIES, TICKET_PRIORITY } from '../../utils/constants.js'

export default function AIRecommendationPanel({ recommendation, ticket, editable = false, onApplied, onUseReply }) {
  const { user } = useAuth()
  const [busy, setBusy] = useState(false)
  const [showReasoning, setShowReasoning] = useState(true)
  const [showOverrideModal, setShowOverrideModal] = useState(false)
  const [overrideCategory, setOverrideCategory] = useState(recommendation?.category || ticket?.category || 'Technical')
  const [overridePriority, setOverridePriority] = useState(recommendation?.priority || ticket?.priority || 'medium')
  const [toastMsg, setToastMsg] = useState('')

  if (!recommendation) return null

  const showNotification = (msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 3000)
  }

  const handleDecision = async (decision, overrideData = null) => {
    setBusy(true)
    try {
      const result = reviewRecommendation(recommendation.id, {
        decision,
        reviewedBy: user?.displayName || user?.uid || 'Support Agent',
        overrideFields: overrideData,
      })

      const fieldsToApply = overrideData
        ? { category: overrideData.category, priority: overrideData.priority }
        : { category: recommendation.category, priority: recommendation.priority }

      if (ticket?.id && (decision === 'accepted' || decision === 'overridden')) {
        await updateTicketFields(ticket.id, fieldsToApply, user?.displayName || 'Agent')
      }

      showNotification(`AI recommendation ${decision}!`)
      setShowOverrideModal(false)
      onApplied?.(decision, fieldsToApply)
    } catch (err) {
      console.error(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/40 rounded-2xl p-5 shadow-xl relative overflow-hidden text-slate-100 space-y-4">
      {/* Toast banner */}
      {toastMsg && (
        <div className="absolute top-2 right-4 bg-emerald-500 text-slate-950 font-bold text-xs px-3 py-1 rounded-full shadow-lg animate-in fade-in duration-200">
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
            <Sparkles size={18} className="animate-spin-slow" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              AI Ticket Assistant & Reasoning
              <span className="text-[10px] font-mono font-normal px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                GPT Engine
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Automated classification & Admin rule evaluation</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Status Badge */}
          <span
            className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border ${
              recommendation.status === 'accepted'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : recommendation.status === 'rejected'
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : recommendation.status === 'overridden'
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
            }`}
          >
            {recommendation.status || 'Pending Review'}
          </span>
        </div>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {/* Priority Recommendation */}
        <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
          <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center justify-between">
            <span>AI Priority Detection</span>
            {recommendation.priority === 'critical' && <ShieldAlert size={14} className="text-red-400 animate-pulse" />}
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-md text-xs font-extrabold uppercase border ${PRIORITY_COLORS[recommendation.priority] || 'bg-slate-700 text-slate-200'}`}>
              {recommendation.priority}
            </span>
            <span className="text-[11px] text-slate-400">Target SLA</span>
          </div>
        </div>

        {/* Category Recommendation */}
        <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
          <div className="text-[11px] font-semibold text-slate-400 mb-1">AI Category Classification</div>
          <div className="font-bold text-white text-sm">{recommendation.category}</div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
        <div className="text-[11px] font-bold text-indigo-300 mb-1 uppercase tracking-wider">AI Executive Summary</div>
        <p className="text-slate-300 leading-relaxed">{recommendation.summary}</p>
      </div>

      {/* Reasoning Accordion */}
      <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 text-xs overflow-hidden">
        <button
          onClick={() => setShowReasoning(!showReasoning)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-indigo-200 font-semibold bg-indigo-900/30 hover:bg-indigo-900/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Bot size={14} className="text-indigo-400" />
            <span>AI Prioritization & Category Reasoning</span>
          </div>
          {showReasoning ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showReasoning && (
          <div className="p-3.5 text-slate-300 text-xs leading-relaxed space-y-2 border-t border-indigo-500/20 bg-slate-950/40">
            <p>{recommendation.reasoning}</p>
            {recommendation.matchedRule && (
              <div className="text-[11px] text-indigo-400 flex items-center gap-1.5 pt-1 font-mono">
                <Check size={12} /> Active Admin Rule: {recommendation.matchedRule}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Next Action Suggestion */}
      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
        <div className="text-[11px] font-bold text-amber-300 mb-1 uppercase tracking-wider flex items-center gap-1.5">
          <ArrowRight size={14} className="text-amber-400" /> AI Suggested Next Action
        </div>
        <p className="text-slate-200 font-medium">{recommendation.nextAction}</p>
      </div>

      {/* Suggested Reply with Use Button */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider">AI Suggested Reply Draft</span>
          {onUseReply && (
            <button
              onClick={() => onUseReply(recommendation.suggestedReply)}
              className="px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Copy size={12} /> Use Reply in Response Box
            </button>
          )}
        </div>
        <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs whitespace-pre-wrap font-sans leading-relaxed">
          {recommendation.suggestedReply}
        </div>
      </div>

      {/* Controls for Agents/Admins */}
      {editable && (
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <button
            disabled={busy}
            onClick={() => handleDecision('accepted')}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <CheckCircle2 size={15} /> Accept AI Suggestion
          </button>

          <button
            disabled={busy}
            onClick={() => setShowOverrideModal(true)}
            className="flex-1 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl shadow-lg shadow-amber-600/20 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <RefreshCw size={15} /> Override & Customize
          </button>

          <button
            disabled={busy}
            onClick={() => handleDecision('rejected')}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <XCircle size={15} /> Reject
          </button>
        </div>
      )}

      {/* Manual Override Modal */}
      {showOverrideModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl text-slate-100 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="font-bold text-base text-white flex items-center gap-2">
                <RefreshCw size={16} className="text-amber-400" /> Override AI Suggestion
              </h4>
              <button onClick={() => setShowOverrideModal(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Select custom Category and Priority values. Your override decision will be saved for audit history.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Select Category</label>
                <select
                  value={overrideCategory}
                  onChange={(e) => setOverrideCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                >
                  {TICKET_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Select Priority</label>
                <select
                  value={overridePriority}
                  onChange={(e) => setOverridePriority(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500 capitalize"
                >
                  {Object.values(TICKET_PRIORITY).map((p) => (
                    <option key={p} value={p}>
                      {p.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={() =>
                  handleDecision('overridden', { category: overrideCategory, priority: overridePriority })
                }
                className="flex-1 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold py-2.5 rounded-xl transition-all"
              >
                Apply Override
              </button>
              <button
                onClick={() => setShowOverrideModal(false)}
                className="px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold py-2.5 rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
