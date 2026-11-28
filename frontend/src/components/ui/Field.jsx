// A label with an input under it. Pass children to use a select or textarea instead.
export default function Field({ label, hint, children, ...inputProps }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children || <input className="input" {...inputProps} />}
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </label>
  )
}
