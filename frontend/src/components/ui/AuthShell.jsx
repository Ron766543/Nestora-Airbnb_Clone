import SafeImg from './SafeImg'
import { unsplash } from '../../data/seed'

// The frame around every login, register and password page
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="page grid gap-10 py-10 lg:grid-cols-2 lg:py-16">
      <div className="relative hidden overflow-hidden rounded-[2.5rem] border border-slate-200 shadow-xl shadow-violet-200/60 lg:block">
        <SafeImg src={unsplash('1499793983690-e29da59ef1c2', 1000)} alt="A beach house with palm trees" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-8 text-white">
          <p className="font-display text-4xl font-bold leading-tight">Stay somewhere you will remember.</p>
          <p className="mt-2 text-white/80">Cabins, villas and city lofts from hosts who care.</p>
        </div>
      </div>

      <div className="card w-full max-w-md self-center justify-self-center p-6 sm:p-8">
        <h1 className="text-3xl font-bold">{title}</h1>
        {subtitle && <p className="mt-1 text-slate-600">{subtitle}</p>}
        <div className="mt-6">{children}</div>
        {footer && <p className="mt-6 text-center text-sm">{footer}</p>}
      </div>
    </div>
  )
}
