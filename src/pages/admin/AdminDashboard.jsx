import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Layers,
  ShieldAlert,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { getDashboardMetrics } from '../../services/ticketService.js'
import { getActivityLogs } from '../../services/activityService.js'
import { formatDate } from '../../utils/formatters.js'

const CATEGORY_COLORS = ['#6366f1', '#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
const PRIORITY_COLORS_BAR = {
  low: '#64748b',
  medium: '#3b82f6',
  high: '#f59e0b',
  critical: '#ef4444',
}

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null)
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      const m = getDashboardMetrics()
      setMetrics(m)
      const logs = await getActivityLogs(10)
      setActivities(logs)
      setLoading(false)
    }
    loadData()
  }, [])

  if (loading || !metrics) {
    return <div className="py-16 text-center text-xs text-slate-400">Loading admin metrics...</div>
  }

  const categoryChartData = Object.keys(metrics.categoryCounts || {}).map((cat) => ({
    name: cat,
    value: metrics.categoryCounts[cat],
  }))

  const priorityChartData = Object.keys(metrics.priorityCounts || {}).map((p) => ({
    name: p.toUpperCase(),
    count: metrics.priorityCounts[p],
    fill: PRIORITY_COLORS_BAR[p] || '#6366f1',
  }))

  const agentChartData = Object.keys(metrics.agentCounts || {}).map((agent) => ({
    name: agent,
    count: metrics.agentCounts[agent],
  }))

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Executive Admin Command Center
          </div>
          <h1 className="text-xl font-bold text-white">System Operations & AI Rule Metrics</h1>
          <p className="text-xs text-slate-400">
            Real-time ticket volume distribution, SLA breach monitoring, and automated AI rule analytics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/ai-rules"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all"
          >
            <BarChart3 size={15} /> Configure AI Rules
          </Link>
          <Link
            to="/admin/tickets"
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-all"
          >
            All Tickets Matrix
          </Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Total Tickets</span>
            <Ticket size={16} className="text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-white">{metrics.total}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Open Queue</span>
            <Clock size={16} className="text-sky-400" />
          </div>
          <div className="text-2xl font-black text-sky-400">{metrics.open}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>In Progress</span>
            <Layers size={16} className="text-indigo-400" />
          </div>
          <div className="text-2xl font-black text-indigo-400">{metrics.inProgress}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Critical SLA</span>
            <ShieldAlert size={16} className="text-red-400" />
          </div>
          <div className="text-2xl font-black text-red-400">{metrics.critical}</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Resolved</span>
            <CheckCircle2 size={16} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{metrics.resolved}</div>
        </div>
      </div>

      {/* Visual Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Breakdown Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Layers size={16} className="text-indigo-400" /> Tickets by Category
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">Distribution</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  innerRadius={45}
                  paddingAngle={4}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {categoryChartData.map((_, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Level Distribution */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert size={16} className="text-red-400" /> Tickets by Priority
            </h3>
            <span className="text-[10px] text-slate-500 font-mono">SLA Breakdown</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityChartData}>
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {priorityChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity Log Feed */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Activity size={16} className="text-emerald-400" /> Live Ticket Activity Stream
          </h3>
          <span className="text-[10px] text-slate-400 font-mono">Realtime Audit Log</span>
        </div>

        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {activities.length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">No recent activity logs.</p>
          ) : (
            activities.map((log) => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-200">{log.details}</div>
                  <div className="text-[10px] text-slate-500 flex items-center gap-2">
                    <span>By: <strong className="text-slate-400 font-normal">{log.userName || log.userId}</strong></span>
                    <span className="uppercase text-[9px] px-1 rounded bg-slate-800 text-indigo-300">{log.action}</span>
                  </div>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{formatDate(log.timestamp)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
