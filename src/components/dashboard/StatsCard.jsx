export default function StatsCard({ label, value, icon: Icon, accent = 'text-primary-600' }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
      {Icon && (
        <div className={`w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center ${accent}`}>
          <Icon size={20} />
        </div>
      )}
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  )
}
