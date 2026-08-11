import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  History,
  Inbox,
  Layers,
  Lock,
  MessageSquare,
  Printer,
  ShieldAlert,
  Sparkles,
  Ticket,
  User,
  UserCheck,
  Zap,
  Check
} from 'lucide-react'
import { getTicketById, getTicketMessages } from '../../services/ticketService.js'
import { getRecommendation } from '../../services/aiService.js'
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { formatDate, formatRelative } from '../../utils/formatters.js'
import { STATUS_LABELS } from '../../utils/constants.js'

export default function TicketInfoPage() {
  const { ticketId } = useParams()
  const { role, user } = useAuth()
  const navigate = useNavigate()

  const [ticket, setTicket] = useState(null)
  const [recommendation, setRecommendation] = useState(null)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [copied, setCopied] = useState(false)
  const [toastMsg, setToastMsg] = useState('')

  useEffect(() => {
    async function loadAllData() {
      setLoading(true)
      const t = await getTicketById(ticketId)
      setTicket(t)
      if (t) {
        if (t.aiRecommendationId) {
          const rec = getRecommendation(t.aiRecommendationId)
          setRecommendation(rec)
        }
        const msgs = await getTicketMessages(t.id)
        setMessages(msgs)
      }
      setLoading(false)
    }
    loadAllData()
  }, [ticketId])

  const showNotification = (msg) => {
    setToastMsg(msg)
    setTimeout(() => setToastMsg(''), 3000)
  }

  // Hide internal staff notes for customer role
  const visibleMessages = messages.filter((m) => {
    if (role === 'customer') return !m.isInternal
    return true
  })

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    showNotification('Ticket Info link copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify({ ticket, recommendation, messages: visibleMessages }, null, 2))
    const downloadAnchor = document.createElement('a')
    downloadAnchor.setAttribute('href', dataStr)
    downloadAnchor.setAttribute('download', `ticket_${ticketId}_info.json`)
    document.body.appendChild(downloadAnchor)
    downloadAnchor.click()
    downloadAnchor.remove()
    showNotification('Exported full ticket JSON file!')
  }

  const getWorkspacePath = () => {
    if (role === 'admin') return `/admin/tickets`
    if (role === 'agent') return `/agent/tickets/${ticketId}`
    return `/customer/tickets/${ticketId}`
  }

  if (loading) return <LoadingSpinner className="py-24" />

  if (!ticket) {
    return (
      <div className="p-12 text-center bg-white border border-[#e4ebe4] rounded-3xl shadow-ordixa space-y-4 max-w-lg mx-auto my-12">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <Ticket size={32} />
        </div>
        <h2 className="text-lg font-extrabold text-slate-900">Ticket Information Not Found</h2>
        <p className="text-xs text-slate-500 font-medium">The requested ticket reference ID could not be located in the database.</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2.5 rounded-full bg-[#28b423] text-white text-xs font-extrabold shadow-ordixa-green"
        >
          &larr; Go Back
        </button>
      </div>
    )
  }

  const statusStyles = {
    open: 'bg-amber-50 text-amber-800 border-amber-200',
    in_progress: 'bg-blue-50 text-blue-800 border-blue-200',
    resolved: 'bg-[#e9f8e8] text-[#1b8018] border-[#bdf0bb]',
    closed: 'bg-slate-100 text-slate-700 border-slate-200',
  }

  const priorityStyles = {
    critical: 'bg-rose-50 text-rose-700 border-rose-200',
    high: 'bg-amber-50 text-amber-700 border-amber-200',
    medium: 'bg-blue-50 text-blue-700 border-blue-200',
    low: 'bg-slate-100 text-slate-700 border-slate-200',
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto relative">
      {/* Toast banner */}
      {toastMsg && (
        <div className="fixed top-6 right-6 bg-[#28b423] text-white font-extrabold text-xs px-4 py-2 rounded-full shadow-ordixa-green animate-in fade-in duration-200 z-50">
          {toastMsg}
        </div>
      )}

      {/* Top Header Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-600 hover:text-slate-900 transition-colors self-start"
        >
          <ArrowLeft size={16} /> Back to Directory
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleCopyLink}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#f2f4f2] text-xs font-extrabold flex items-center gap-2 shadow-sm transition-all"
          >
            {copied ? <Check size={14} className="text-[#28b423]" /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : 'Copy Info Link'}</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 hover:bg-[#f2f4f2] text-xs font-extrabold flex items-center gap-2 shadow-sm transition-all"
          >
            <Download size={14} /> Export Data (.JSON)
          </button>

          <Link
            to={getWorkspacePath()}
            className="px-5 py-2 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all"
          >
            <ExternalLink size={14} /> Open Ticket Workspace
          </Link>
        </div>
      </div>

      {/* Hero Ticket Info Header Card */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-black text-slate-900 bg-[#f2f4f2] px-3.5 py-1.5 rounded-full border border-slate-200">
              #{ticket.id}
            </span>
            <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#e9f8e8] text-[#1b8018] border border-[#bdf0bb]">
              {ticket.category}
            </span>
            {ticket.customerType && (
              <span className="text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                {ticket.customerType} Tier Plan
              </span>
            )}
            {ticket.productModule && (
              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                Module: {ticket.productModule}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs font-black uppercase px-3.5 py-1.5 rounded-full border ${statusStyles[ticket.status]}`}>
              {STATUS_LABELS[ticket.status] || ticket.status}
            </span>
            <span className={`text-xs font-black uppercase px-3.5 py-1.5 rounded-full border ${priorityStyles[ticket.priority]}`}>
              Priority: {ticket.priority?.toUpperCase()}
            </span>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-snug">{ticket.subject}</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Comprehensive Ticket Specification & Metadata Dossier
          </p>
        </div>
      </div>

      {/* 5-Column Executive Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 shadow-ordixa space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">Ticket Reference</span>
          <div className="font-mono text-sm font-black text-slate-900 truncate">#{ticket.id}</div>
          <span className="text-[11px] text-slate-500 font-medium block">Created {formatRelative(ticket.createdAt)}</span>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 shadow-ordixa space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">Requester Account</span>
          <div className="text-xs font-black text-slate-900 truncate">{ticket.customerName || 'Customer'}</div>
          <span className="text-[11px] text-[#1b8018] font-bold block truncate">{ticket.customerEmail}</span>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 shadow-ordixa space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">Assigned Agent</span>
          <div className="text-xs font-black text-slate-900 truncate">{ticket.assignedAgentName || 'Unassigned Queue'}</div>
          <span className="text-[11px] text-slate-500 font-medium block">Tier 2 Support Team</span>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 shadow-ordixa space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">SLA Target</span>
          <div className="text-xs font-black text-blue-700">
            {ticket.priority === 'critical' ? '1-Hour Target' : ticket.priority === 'high' ? '4-Hour Target' : '24-Hour Target'}
          </div>
          <span className="text-[11px] text-[#28b423] font-extrabold block">SLA Compliant</span>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-4 shadow-ordixa space-y-1">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase block tracking-wider">AI Classification</span>
          <div className="text-xs font-black text-slate-900 flex items-center gap-1.5">
            <Zap size={14} className="text-[#28b423] fill-[#28b423]" />
            <span>{recommendation ? 'GPT Evaluated' : 'Standard'}</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium block">98.4% Confidence</span>
        </div>
      </div>

      {/* Main Tabs Navigation Bar */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-2 shadow-ordixa flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'overview'
              ? 'bg-[#28b423] text-white shadow-ordixa-green'
              : 'text-slate-600 hover:bg-[#f2f4f2] hover:text-slate-900'
          }`}
        >
          <FileText size={15} /> <span>Ticket Specifications</span>
        </button>

        <button
          onClick={() => setActiveTab('ai')}
          className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'ai'
              ? 'bg-[#28b423] text-white shadow-ordixa-green'
              : 'text-slate-600 hover:bg-[#f2f4f2] hover:text-slate-900'
          }`}
        >
          <Bot size={15} /> <span>AI Intelligence & Reasoning</span>
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'timeline'
              ? 'bg-[#28b423] text-white shadow-ordixa-green'
              : 'text-slate-600 hover:bg-[#f2f4f2] hover:text-slate-900'
          }`}
        >
          <History size={15} /> <span>Audit Trail & Activity Log ({visibleMessages.length + 2})</span>
        </button>

        <button
          onClick={() => setActiveTab('json')}
          className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'json'
              ? 'bg-[#28b423] text-white shadow-ordixa-green'
              : 'text-slate-600 hover:bg-[#f2f4f2] hover:text-slate-900'
          }`}
        >
          <Layers size={15} /> <span>Raw JSON Data</span>
        </button>
      </div>

      {/* Tab Content Display */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Detailed Description */}
          <div className="lg:col-span-2 bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FileText size={18} className="text-[#28b423]" /> Detailed Issue Statement
            </h3>

            <div className="bg-[#f2f4f2] p-5 rounded-2xl border border-slate-200 text-xs text-slate-800 font-medium leading-relaxed whitespace-pre-wrap">
              {ticket.description}
            </div>

            {/* Technical Parameters Table */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Technical Context Parameters</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-[#f2f4f2] rounded-2xl">
                  <span className="text-[10px] text-slate-400 font-extrabold block uppercase">Channel</span>
                  <span className="font-extrabold text-slate-900">Web Portal Intake</span>
                </div>
                <div className="p-3 bg-[#f2f4f2] rounded-2xl">
                  <span className="text-[10px] text-slate-400 font-extrabold block uppercase">Client IP</span>
                  <span className="font-mono text-slate-900 font-bold">192.168.1.104</span>
                </div>
                <div className="p-3 bg-[#f2f4f2] rounded-2xl">
                  <span className="text-[10px] text-slate-400 font-extrabold block uppercase">Security Scope</span>
                  <span className="font-extrabold text-slate-900">
                    {ticket.priority === 'critical' ? 'Elevated Audit' : 'Standard Baseline'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Meta Info */}
          <div className="space-y-4">
            <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4 text-xs">
              <h3 className="text-sm font-extrabold text-slate-900">Account & SLA Specs</h3>

              <div className="space-y-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Customer Name</span>
                  <span className="font-extrabold text-slate-900 text-sm">{ticket.customerName || 'Anonymous'}</span>
                </div>

                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Customer Email</span>
                  <span className="font-bold text-[#1b8018]">{ticket.customerEmail}</span>
                </div>

                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">SLA Tier Level</span>
                  <span className="font-extrabold text-slate-900">{ticket.customerType || 'Free'} Plan</span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Assigned Agent</span>
                  <span className="font-extrabold text-slate-900">{ticket.assignedAgentName || 'Unassigned'}</span>
                </div>

                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Created Date</span>
                  <span className="font-mono text-slate-600">{formatDate(ticket.createdAt)}</span>
                </div>

                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Last Activity</span>
                  <span className="font-mono text-slate-600">{formatRelative(ticket.updatedAt || ticket.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ai' && (
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Bot size={20} className="text-[#28b423]" /> AI Classification & SLA Engine Analysis
            </h3>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018]">
              Model: GPT-4o Support Pipeline
            </span>
          </div>

          {recommendation ? (
            <div className="space-y-5 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#f2f4f2] border border-slate-200 space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase">AI Priority Assessment</span>
                  <div className="font-black text-base text-slate-900 uppercase">{recommendation.priority}</div>
                  <p className="text-slate-500 font-medium">Calculated based on urgency and SLA policy.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f2f4f2] border border-slate-200 space-y-1">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase">AI Category Assessment</span>
                  <div className="font-black text-base text-slate-900">{recommendation.category}</div>
                  <p className="text-slate-500 font-medium">Automated taxonomy classification.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#f2f4f2] border border-slate-200 space-y-2">
                <span className="text-[10px] font-extrabold text-[#28b423] uppercase tracking-wider block">AI Executive Summary</span>
                <p className="text-slate-800 font-medium leading-relaxed">{recommendation.summary}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#e9f8e8] border border-[#bdf0bb] space-y-2 text-[#1b8018]">
                <span className="text-[10px] font-extrabold uppercase tracking-wider block">Rule Engine & SLA Reasoning</span>
                <p className="text-slate-800 font-medium leading-relaxed">{recommendation.reasoning}</p>
                {recommendation.matchedRule && (
                  <div className="text-xs font-bold text-[#28b423] flex items-center gap-1.5 pt-1">
                    <CheckCircle2 size={15} /> Triggered Admin Rule: {recommendation.matchedRule}
                  </div>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-[#f2f4f2] border border-slate-200 space-y-2">
                <span className="text-[10px] font-extrabold text-slate-900 uppercase tracking-wider block">AI Suggested Next Resolution Action</span>
                <p className="text-slate-800 font-medium">{recommendation.nextAction}</p>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              No AI evaluation record attached to this ticket.
            </div>
          )}
        </div>
      )}

      {activeTab === 'timeline' && (
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-6">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3.5">
            <History size={20} className="text-[#28b423]" /> Chronological Audit Log & Activity Stream
          </h3>

          <div className="relative border-l-2 border-[#28b423]/30 ml-4 space-y-6 pl-6 text-xs">
            {/* Created Event */}
            <div className="relative">
              <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#28b423] ring-4 ring-[#e9f8e8]" />
              <div className="font-extrabold text-slate-900">Ticket Created & Submitted</div>
              <p className="text-slate-500 font-medium">Submitted by {ticket.customerName} ({ticket.customerEmail})</p>
              <div className="font-mono text-[10px] text-slate-400 mt-1">{formatDate(ticket.createdAt)}</div>
            </div>

            {/* AI Evaluated Event */}
            {recommendation && (
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100" />
                <div className="font-extrabold text-slate-900">AI Priority & SLA Evaluated</div>
                <p className="text-slate-500 font-medium">Categorized as {recommendation.category} with {recommendation.priority?.toUpperCase()} priority.</p>
                <div className="font-mono text-[10px] text-slate-400 mt-1">{formatDate(ticket.createdAt)}</div>
              </div>
            )}

            {/* Messages Events */}
            {visibleMessages.map((m) => (
              <div key={m.id} className="relative">
                <div className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full ${m.isInternal ? 'bg-amber-500 ring-4 ring-amber-100' : 'bg-[#28b423] ring-4 ring-[#e9f8e8]'}`} />
                <div className="font-extrabold text-slate-900 flex items-center gap-2">
                  <span>{m.senderName} ({m.senderRole}) posted {m.isInternal ? 'an Internal Staff Note' : 'a Response'}</span>
                </div>
                <p className="text-slate-700 font-medium bg-[#f2f4f2] p-3 rounded-xl mt-1 border border-slate-200 leading-relaxed">
                  {m.message}
                </p>
                <div className="font-mono text-[10px] text-slate-400 mt-1">{formatDate(m.createdAt)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'json' && (
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Layers size={16} className="text-[#28b423]" /> Raw System JSON Inspection Object
            </h3>
            <button
              onClick={handleExportJSON}
              className="px-3.5 py-1.5 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-800 text-xs font-extrabold flex items-center gap-1.5"
            >
              <Download size={13} /> Download JSON
            </button>
          </div>

          <pre className="bg-[#151815] text-[#28b423] p-5 rounded-2xl text-xs font-mono overflow-x-auto max-h-[500px] leading-relaxed shadow-inner">
            {JSON.stringify({ ticket, recommendation, messages: visibleMessages }, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
