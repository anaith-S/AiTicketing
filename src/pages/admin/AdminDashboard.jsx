import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Globe2,
  Layers,
  MapPin,
  MoreHorizontal,
  ShieldAlert,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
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

const CATEGORY_COLORS = ['#28b423', '#3b82f6', '#06b6d4', '#a3e635', '#f59e0b', '#ef4444', '#8b5cf6']

// Monthly time series dataset for Ordixa Area Chart
const MONTHLY_ANALYTICS = [
  { month: 'Jan', tickets: 420, aiResolved: 310, revenue: '$42,500' },
  { month: 'Feb', tickets: 580, aiResolved: 450, revenue: '$58,200' },
  { month: 'Mar', tickets: 720, aiResolved: 610, revenue: '$71,000' },
  { month: 'Apr', tickets: 650, aiResolved: 540, revenue: '$64,800' },
  { month: 'May', tickets: 890, aiResolved: 780, revenue: '$92,300' },
  { month: 'Jun', tickets: 940, aiResolved: 830, revenue: '$98,100' },
  { month: 'Jul', tickets: 1120, aiResolved: 1010, revenue: '$115,000' },
  { month: 'Aug', tickets: 1280, aiResolved: 1180, revenue: '$134,200' },
]

const REGIONS = [
  { name: 'North America', percent: 46, tickets: '1,248', color: 'bg-[#28b423]' },
  { name: 'Europe & UK', percent: 28, tickets: '762', color: 'bg-blue-500' },
  { name: 'Asia Pacific', percent: 18, tickets: '490', color: 'bg-[#a3e635]' },
  { name: 'Latin America', percent: 8, tickets: '215', color: 'bg-amber-500' },
]

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null)
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [chartMode, setChartMode] = useState('volume')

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
    return (
      <div className="py-24 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-[#28b423] border-t-transparent mb-3" />
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Loading Ordixa Analytics...</p>
      </div>
    )
  }

  const categoryChartData = Object.keys(metrics.categoryCounts || {}).map((cat) => ({
    name: cat,
    value: metrics.categoryCounts[cat],
  }))

  const priorityChartData = Object.keys(metrics.priorityCounts || {}).map((p) => ({
    name: p.toUpperCase(),
    count: metrics.priorityCounts[p],
  }))

  return (
    <div className="space-y-6">
      {/* Ordixa Hero Header Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 sm:p-7 shadow-ordixa flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Sales & Support Analytics Matrix</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Ordixa System Overview & Performance
          </h1>
          <p className="text-xs text-slate-500 font-medium max-w-2xl">
            Real-time telemetry, AI resolution efficiency, SLA breach monitoring, and ticket pipeline velocity.
          </p>
        </div>

        <div className="flex items-center gap-3 z-10 shrink-0">
          <Link
            to="/admin/ai-rules"
            className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all hover:scale-[1.02]"
          >
            <Sparkles size={16} /> Configure AI Rules
          </Link>
          <Link
            to="/admin/tickets"
            className="px-5 py-3 rounded-full bg-[#f2f4f2] hover:bg-[#eaeeea] text-slate-800 text-xs font-extrabold border border-[#e4ebe4] transition-all"
          >
            All Tickets
          </Link>
        </div>
      </div>

      {/* 5-Column Ordixa Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1 */}
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#e9f8e8] text-[#28b423] flex items-center justify-center">
              <Ticket size={20} />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018]">
              <TrendingUp size={12} /> +14.2%
            </span>
          </div>
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Total Volume</p>
          <p className="text-2xl font-black text-slate-900 tracking-tight">{metrics.total}</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock size={20} />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700">
              -6.5%
            </span>
          </div>
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Open Queue</p>
          <p className="text-2xl font-black text-amber-600 tracking-tight">{metrics.open}</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Layers size={20} />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
              Active
            </span>
          </div>
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">In Progress</p>
          <p className="text-2xl font-black text-blue-600 tracking-tight">{metrics.inProgress}</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700">
              Action Required
            </span>
          </div>
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Critical SLA</p>
          <p className="text-2xl font-black text-rose-600 tracking-tight">{metrics.critical}</p>
        </div>

        {/* Card 5 */}
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#e9f8e8] text-[#1b8018] flex items-center justify-center">
              <CheckCircle2 size={20} />
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018]">
              98.4% Rate
            </span>
          </div>
          <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Resolved</p>
          <p className="text-2xl font-black text-[#28b423] tracking-tight">{metrics.resolved}</p>
        </div>
      </div>

      {/* Main Ordixa Analytics Grid (Wide Area Chart + Stacked Right Column) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Wide Sales & Ticket Performance Area Chart */}
        <div className="lg:col-span-2 bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Ticket Volume & AI Resolution Performance
                </h3>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#e9f8e8] text-[#1b8018]">
                  Live
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Monthly trajectory comparing total inbound tickets vs AI automated resolutions.
              </p>
            </div>

            {/* Pill Filter Tabs */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#f2f4f2] border border-[#e4ebe4]">
              <button
                onClick={() => setChartMode('volume')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  chartMode === 'volume' ? 'bg-[#28b423] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Volume Trajectory
              </button>
              <button
                onClick={() => setChartMode('ai')}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  chartMode === 'ai' ? 'bg-[#28b423] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                AI Efficiency
              </button>
            </div>
          </div>

          {/* Chart Container */}
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_ANALYTICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="ordixaGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#28b423" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#28b423" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="ordixaLime" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a3e635" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#a3e635" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" tick={{ fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151815',
                    borderColor: '#262d26',
                    borderRadius: '16px',
                    color: '#ffffff',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="tickets"
                  name="Total Tickets"
                  stroke="#28b423"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#ordixaGreen)"
                />
                <Area
                  type="monotone"
                  dataKey="aiResolved"
                  name="AI Auto-Resolved"
                  stroke="#a3e635"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#ordixaLime)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bottom Chart Stats Summary Bar */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-[10px] uppercase font-extrabold text-slate-400">Avg Resolution Time</p>
              <p className="text-lg font-black text-slate-900">1.4 Hours</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-extrabold text-slate-400">First Contact Resolution</p>
              <p className="text-lg font-black text-[#28b423]">88.6%</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-extrabold text-slate-400">Customer CSAT</p>
              <p className="text-lg font-black text-slate-900">4.92 / 5.0</p>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Stacked Breakdown Cards (Ordixa Donut + Location Map) */}
        <div className="space-y-6">
          {/* Category Breakdown (Donut Pie) */}
          <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Category Distribution</h3>
              <span className="text-[10px] font-extrabold text-slate-400 uppercase">Share</span>
            </div>

            <div className="h-44 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={72}
                    paddingAngle={4}
                  >
                    {categoryChartData.map((_, i) => (
                      <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#151815',
                      borderRadius: '12px',
                      color: '#ffffff',
                      fontSize: '11px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xl font-black text-slate-900">{metrics.total}</span>
                <span className="text-[9px] font-bold uppercase text-slate-400">Tickets</span>
              </div>
            </div>

            {/* Category Legend Pill list */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {categoryChartData.slice(0, 4).map((cat, idx) => (
                <span
                  key={cat.name}
                  className="inline-flex items-center gap-1.5 text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-[#f2f4f2] text-slate-700"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[idx % CATEGORY_COLORS.length] }}
                  />
                  {cat.name}: {cat.value}
                </span>
              ))}
            </div>
          </div>

          {/* Regional / Geographic Distribution (Ordixa Map Card Style) */}
          <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#28b423]" />
                <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">Geographic Ticket Origin</h3>
              </div>
              <span className="text-[10px] font-bold text-slate-400">Global</span>
            </div>

            <div className="space-y-3">
              {REGIONS.map((region) => (
                <div key={region.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${region.color}`} />
                      {region.name}
                    </span>
                    <span className="font-extrabold text-slate-900">{region.percent}%</span>
                  </div>
                  <div className="w-full bg-[#f2f4f2] h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${region.color}`}
                      style={{ width: `${region.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Ticket Audit Stream & Activity Table (Ordixa Table Aesthetics) */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Activity size={18} className="text-[#28b423]" /> Realtime Audit Log & Ticket Telemetry
            </h3>
            <p className="text-xs text-slate-500">Live operational events logged by system rules and support staff.</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] self-start sm:self-auto">
            {activities.length} Events Recorded
          </span>
        </div>

        <div className="divide-y divide-slate-100 overflow-x-auto">
          {activities.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">No recent activity logged.</p>
          ) : (
            activities.map((log) => (
              <div
                key={log.id}
                className="py-3.5 px-2 flex items-center justify-between gap-4 hover:bg-[#f9faf9] rounded-2xl transition-colors text-xs"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#e9f8e8] text-[#1b8018] font-bold flex items-center justify-center shrink-0">
                    <Zap size={16} />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-slate-900">{log.details}</div>
                    <div className="text-[11px] text-slate-500 flex items-center gap-2">
                      <span>Initiated by: <strong className="text-slate-700 font-semibold">{log.userName || log.userId}</strong></span>
                      <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {log.action}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[11px] font-bold text-slate-500 font-mono">
                    {formatDate(log.timestamp)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
