import { TrendingUp } from 'lucide-react'

export default function StatsCard({ label, value, change = '+12.4%', positive = true, icon: Icon, bgIcon = 'bg-[#e9f8e8]', textIcon = 'text-[#28b423]' }) {
  return (
    <div className="bg-white border border-[#e4ebe4] rounded-3xl p-5 shadow-ordixa hover:shadow-ordixa-lg transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-11 h-11 rounded-2xl ${bgIcon} ${textIcon} flex items-center justify-center font-bold`}>
          {Icon && <Icon size={22} />}
        </div>
        {change && (
          <span className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
            positive ? 'bg-[#e9f8e8] text-[#1b8018]' : 'bg-rose-50 text-rose-700'
          }`}>
            <TrendingUp size={12} className={positive ? '' : 'rotate-180'} />
            {change}
          </span>
        )}
      </div>
      <div>
        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  )
}
