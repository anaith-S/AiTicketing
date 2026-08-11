import { useState } from 'react'
import { ArrowRight, Bot, Check, CheckCircle2, ChevronDown, ChevronUp, Copy, HelpCircle, RefreshCw, ShieldAlert, Sparkles, X, XCircle, Zap } from 'lucide-react'
import { reviewRecommendation } from '../../services/aiService.js'
import { updateTicketFields } from '../../services/ticketService.js'
import { useAuth } from '../../hooks/useAuth.js'
import { TICKET_CATEGORIES, TICKET_PRIORITY } from '../../utils/constants.js'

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
    <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4 relative overflow-hidden text-slate-800">
      {/* Toast banner */}
      {toastMsg && (
        <div className="absolute top-3 right-4 bg-[#28b423] text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow-ordixa-green animate-in fade-in duration-200 z-10">
          {toastMsg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-[#e9f8e8] text-[#28b423] flex items-center justify-center font-bold">
            <Zap size={20} className="fill-[#28b423]" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              Ordixa AI Ticket Intelligence
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#e9f8e8] text-[#1b8018]">
                GPT Rules Engine
              </span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">Automated priority routing & SLA analysis</p>
          </div>
        </div>

        <span
          className={`text-[10px] font-black uppercase px-3 py-1 rounded-full border ${
            recommendation.status === 'accepted'
              ? 'bg-[#e9f8e8] text-[#1b8018] border-[#bdf0bb]'
              : recommendation.status === 'rejected'
              ? 'bg-rose-50 text-rose-700 border-rose-200'
              : recommendation.status === 'overridden'
              ? 'bg-amber-50 text-amber-700 border-amber-200'
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}
        >
          {recommendation.status || 'Pending Review'}
        </span>
      </div>

      {/* Grid Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3.5 rounded-2xl bg-[#f2f4f2] border border-slate-200">
          <div className="text-[10px] font-extrabold text-slate-400 uppercase mb-1 flex items-center justify-between">
            <span>AI Detected Priority</span>
            {recommendation.priority === 'critical' && <ShieldAlert size={14} className="text-rose-600" />}
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase bg-white text-slate-900 border border-slate-300">
              {recommendation.priority}
            </span>
            <span className="text-xs text-slate-500 font-medium">Target SLA Applied</span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#f2f4f2] border border-slate-200">
          <div className="text-[10px] font-extrabold text-slate-400 uppercase mb-1">AI Category Classification</div>
          <div className="font-extrabold text-slate-900 text-sm">{recommendation.category}</div>
        </div>
      </div>

      {/* Executive Summary */}
      <div className="p-4 rounded-2xl bg-[#f2f4f2] text-xs">
        <div className="text-[10px] font-extrabold text-[#28b423] mb-1 uppercase tracking-wider">AI Executive Summary</div>
        <p className="text-slate-700 font-medium leading-relaxed">{recommendation.summary}</p>
      </div>

      {/* Reasoning Accordion */}
      <div className="rounded-2xl border border-slate-200 bg-[#f2f4f2] text-xs overflow-hidden">
        <button
          onClick={() => setShowReasoning(!showReasoning)}
          className="w-full px-4 py-3 flex items-center justify-between text-slate-900 font-extrabold bg-[#e9f8e8] text-[#1b8018] hover:bg-[#d9f4d7] transition-colors"
        >
          <div className="flex items-center gap-2">
            <Bot size={16} />
            <span>AI Prioritization & SLA Reasoning</span>
          </div>
          {showReasoning ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showReasoning && (
          <div className="p-4 text-slate-700 text-xs font-medium leading-relaxed space-y-2 border-t border-[#bdf0bb] bg-white">
            <p>{recommendation.reasoning}</p>
            {recommendation.matchedRule && (
              <div className="text-xs text-[#28b423] font-bold flex items-center gap-1.5 pt-1">
                <Check size={14} /> Active Admin Rule: {recommendation.matchedRule}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Suggested Reply Box */}
      <div className="p-4 rounded-2xl bg-[#f2f4f2] border border-slate-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold text-slate-900 uppercase tracking-wider">AI Suggested Reply Draft</span>
          {onUseReply && (
            <button
              onClick={() => onUseReply(recommendation.suggestedReply)}
              className="px-3 py-1 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors shadow-ordixa-green"
            >
              <Copy size={13} /> Copy to Response Box
            </button>
          )}
        </div>
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs whitespace-pre-wrap font-medium leading-relaxed">
          {recommendation.suggestedReply}
        </div>
      </div>

      {/* Agent Controls */}
      {editable && (
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          <button
            disabled={busy}
            onClick={() => handleDecision('accepted')}
            className="flex-1 bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold py-3 px-4 rounded-full shadow-ordixa-green flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <CheckCircle2 size={16} /> Accept AI Suggestion
          </button>

          <button
            disabled={busy}
            onClick={() => setShowOverrideModal(true)}
            className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold py-3 px-4 rounded-full shadow flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <RefreshCw size={16} /> Override & Edit
          </button>

          <button
            disabled={busy}
            onClick={() => handleDecision('rejected')}
            className="bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-700 text-xs font-extrabold py-3 px-4 rounded-full flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
          >
            <XCircle size={16} /> Reject
          </button>
        </div>
      )}

      {/* Override Modal */}
      {showOverrideModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#e4ebe4] rounded-3xl w-full max-w-md p-6 space-y-4 shadow-ordixa-lg text-slate-800 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                <RefreshCw size={16} className="text-[#28b423]" /> Override AI Suggestion
              </h4>
              <button onClick={() => setShowOverrideModal(false)} className="text-slate-400 hover:text-slate-900 font-bold">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-slate-500 font-medium">
              Select custom Category and Priority values. Your override will update the ticket fields.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-900 font-extrabold mb-1">Select Category</label>
                <select
                  value={overrideCategory}
                  onChange={(e) => setOverrideCategory(e.target.value)}
                  className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] font-medium"
                >
                  {TICKET_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-900 font-extrabold mb-1">Select Priority</label>
                <select
                  value={overridePriority}
                  onChange={(e) => setOverridePriority(e.target.value)}
                  className="w-full bg-[#f2f4f2] border border-slate-200 rounded-2xl px-3.5 py-2.5 text-slate-900 focus:outline-none focus:border-[#28b423] capitalize font-medium"
                >
                  {Object.values(TICKET_PRIORITY).map((p) => (
                    <option key={p} value={p}>
                      {p.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2 border-t border-slate-100">
              <button
                onClick={() =>
                  handleDecision('overridden', { category: overrideCategory, priority: overridePriority })
                }
                className="flex-1 bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold py-3 rounded-full shadow-ordixa-green transition-all"
              >
                Apply Override
              </button>
              <button
                onClick={() => setShowOverrideModal(false)}
                className="px-5 bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-700 text-xs font-extrabold py-3 rounded-full"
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
