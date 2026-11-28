import { TriangleAlert } from 'lucide-react'

export default function ErrorNote({ message, onRetry }) {
  if (!message) return null
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-rose-50 px-4 py-3 text-sm font-medium" role="alert">
      <TriangleAlert size={18} />
      <span className="flex-1">{message}</span>
      {onRetry && <button onClick={onRetry} className="btn py-1! text-sm">Try again</button>}
    </div>
  )
}
