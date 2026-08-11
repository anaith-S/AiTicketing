export default function ChartCard({ title, subtitle, action, children }) {
  return (
    <div className="bg-white border border-[#e4ebe4] rounded-3xl p-6 shadow-ordixa space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 font-medium">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  )
}
