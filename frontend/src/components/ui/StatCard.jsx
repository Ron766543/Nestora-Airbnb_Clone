export default function StatCard({ icon: Icon, label, value, hint, color = 'bg-violet-100 text-violet-600' }) {
  return (
    <div className="card p-5">
      <span className={`grid h-11 w-11 place-items-center rounded-2xl ${color}`}>
        <Icon size={20} />
      </span>
      <p className="mt-4 font-display text-3xl font-bold text-slate-900">{value}</p>
      <p className="font-semibold">{label}</p>
      {hint && <p className="text-sm text-slate-500">{hint}</p>}
    </div>
  )
}
