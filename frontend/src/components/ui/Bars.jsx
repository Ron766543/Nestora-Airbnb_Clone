// Simple horizontal bars, rows look like { label, value, bar } where bar is bar-green, bar-amber or bar-violet
export default function Bars({ rows }) {
  const max = Math.max(...rows.map((r) => r.value), 1)

  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1 flex justify-between text-sm font-semibold">
            <span>{r.label}</span>
            <span>{r.value}</span>
          </div>
          <progress className={`bar ${r.bar}`} value={r.value} max={max} aria-label={r.label} />
        </li>
      ))}
    </ul>
  )
}
