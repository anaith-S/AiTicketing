import { useState } from 'react'
import { BarChart3, CheckCircle, Download, ShieldAlert, Sparkles, TrendingUp, Zap } from 'lucide-react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const TREND_DATA = [
  { day: 'Mon', critical: 2, high: 4, medium: 8, low: 5 },
  { day: 'Tue', critical: 1, high: 6, medium: 10, low: 7 },
  { day: 'Wed', critical: 4, high: 3, medium: 12, low: 4 },
  { day: 'Thu', critical: 0, high: 5, medium: 9, low: 6 },
  { day: 'Fri', critical: 2, high: 7, medium: 11, low: 8 },
  { day: 'Sat', critical: 1, high: 2, medium: 4, low: 3 },
  { day: 'Sun', critical: 0, high: 1, medium: 3, low: 2 },
]

export default function AnalyticsPage() {
  const [downloading, setDownloading] = useState(false)

  const handleExport = () => {
    setDownloading(true)
    setTimeout(() => {
      setDownloading(false)
      alert('CSV Report Exported: ordixa_support_analytics_report.csv')
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9f8e8] text-[#1b8018] text-xs font-extrabold mb-1">
            <Zap size={14} className="fill-[#1b8018]" />
            <span>Operational Performance</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            Support Analytics & SLA Metrics
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Track SLA response time compliance, weekly volume velocity, and AI accuracy metrics.
          </p>
        </div>

        <button
          onClick={handleExport}
          disabled={downloading}
          className="px-5 py-3 rounded-full bg-[#28b423] hover:bg-[#229e1e] text-white text-xs font-extrabold shadow-ordixa-green flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <Download size={15} /> {downloading ? 'Exporting...' : 'Export CSV Report'}
        </button>
      </div>

      {/* SLA Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Critical SLA Compliance Rate
          </div>
          <div className="text-3xl font-black text-[#28b423]">98.4%</div>
          <p className="text-xs text-slate-500 font-medium pt-1">Average response time: 24 mins (Target: 1 hr)</p>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            Average Resolution Time
          </div>
          <div className="text-3xl font-black text-slate-900">3.8 Hours</div>
          <p className="text-xs text-slate-500 font-medium pt-1">Across Enterprise & VIP customer tiers</p>
        </div>

        <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            AI Classification Accuracy
          </div>
          <div className="text-3xl font-black text-blue-600">94.2%</div>
          <p className="text-xs text-slate-500 font-medium pt-1">Based on agent verification rate</p>
        </div>
      </div>

      {/* Weekly Ticket Trend Chart */}
      <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <TrendingUp size={18} className="text-[#28b423]" /> Weekly Ticket Volume Breakdown by Priority
          </h3>
          <span className="text-xs font-bold text-slate-400">Last 7 Days</span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TREND_DATA}>
              <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
              <YAxis stroke="#94a3b8" tick={{ fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151815',
                  borderRadius: '16px',
                  color: '#ffffff',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="critical" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
              <Bar dataKey="high" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
              <Bar dataKey="medium" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="low" stackId="a" fill="#28b423" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
