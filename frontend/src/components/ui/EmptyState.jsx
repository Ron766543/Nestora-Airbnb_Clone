export default function EmptyState({ icon: Icon, title, text, children }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      {Icon && <Icon size={36} className="mb-3" />}
      <h3 className="text-xl font-bold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-slate-600">{text}</p>}
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}
