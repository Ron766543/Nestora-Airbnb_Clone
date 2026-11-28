export default function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16" role="status">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-slate-200 border-t-violet-600" />
      <span className="font-semibold">{label}</span>
    </div>
  )
}
