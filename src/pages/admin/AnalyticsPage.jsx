import { useState } from 'react'
import { BarChart3, CheckCircle, Download, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react'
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
      alert('CSV Report Exported: support_tickets_analytics_report.csv')
    }, 1000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BarChart3 className="text-indigo-400" size={22} /> Support Analytics & SLA Performance
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Analyze resolution time targets, weekly volume trends, and SLA compliance metrics.
          </p>
        </div>

        <button
          onClick={handleExport}
          disabled={downloading}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all self-start md:self-auto"
        >
          <Download size={15} /> {downloading ? 'Exporting CSV...' : 'Export Analytics Report (.CSV)'}
        </button>
      </div>

      {/* SLA Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Critical SLA Compliance Rate
          </div>
          <div className="text-2xl font-black text-emerald-400">98.4%</div>
          <p className="text-[10px] text-slate-500">Average response time: 24 mins (Target: 1 hr)</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Average Resolution Time
          </div>
          <div className="text-2xl font-black text-indigo-400">3.8 Hours</div>
          <p className="text-[10px] text-slate-500">Across Enterprise & VIP tiers</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            AI Auto-Classification Accuracy
          </div>
          <div className="text-2xl font-black text-amber-400">94.2%</div>
          <p className="text-[10px] text-slate-500">Based on agent acceptance rate</p>
        </div>
      </div>

      {/* Weekly Ticket Trend Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <TrendingUp size={16} className="text-indigo-400" /> Weekly Ticket Volume by Priority
          </h3>
          <span className="text-[10px] text-slate-500 font-mono">Last 7 Days</span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TREND_DATA}>
              <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
              />
              <Bar dataKey="critical" stackId="a" fill="#ef4444" radius={[0, 0, 0, 0]} />
              <Bar dataKey="high" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
              <Bar dataKey="medium" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="low" stackId="a" fill="#64748b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
