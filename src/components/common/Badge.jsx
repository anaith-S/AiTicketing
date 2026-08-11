import clsx from 'clsx'

// Generic pill badge. Pass a Tailwind color-class string (see utils/constants.js
// STATUS_COLORS / PRIORITY_COLORS) plus the label to display.
export default function Badge({ label, colorClass, className }) {
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize', colorClass, className)}>
      {label}
    </span>
  )
}
