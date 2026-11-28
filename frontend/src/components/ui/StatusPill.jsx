// info comes from lib/utils.js, for example bookingStatus.PENDING
export default function StatusPill({ info }) {
  if (!info) return null
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-0.5 text-xs font-bold ${info.color}`}>
      {info.label}
    </span>
  )
}
