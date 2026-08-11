import { formatRelative } from '../../utils/formatters.js'

// `activities` = docs from the `activityLogs` collection
export default function RecentActivity({ activities = [] }) {
  if (activities.length === 0) {
    return <p className="text-sm text-gray-400">No recent activity.</p>
  }
  return (
    <ul className="space-y-3">
      {activities.map((a) => (
        <li key={a.id} className="flex items-start justify-between text-sm">
          <span className="text-gray-700">{a.details}</span>
          <span className="text-xs text-gray-400 shrink-0 ml-3">{formatRelative(a.timestamp)}</span>
        </li>
      ))}
    </ul>
  )
}
