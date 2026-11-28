import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import SafeImg from '../../components/ui/SafeImg'
import Reveal from '../../components/ui/Reveal'
import useAuth from '../../hooks/useAuth'
import { hostPerks, unsplash } from '../../data/seed'

export default function BecomeHost() {
  const { user, isHost, isGuest } = useAuth()

  // The button depends on who is looking
  let action = <Link to="/register?role=host" className="btn btn-primary">Create a host account <ArrowRight size={18} /></Link>
  if (isHost) action = <Link to="/host/listings/new" className="btn btn-primary">Add your first listing <ArrowRight size={18} /></Link>

  return (
    <div>
      <section className="page py-12 lg:py-16">
        <div className="card relative overflow-hidden">
          <SafeImg src={unsplash('1600585154340-be6161a56a0c', 1600)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-900/90 via-slate-900/60 to-slate-900/20" />
          <div className="relative max-w-xl p-8 text-white sm:p-14">
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Turn your space into income</h1>
            <p className="mt-4 text-lg text-white/85">Share a room, a cabin or a whole house with travellers and stay in charge of who comes.</p>
            <div className="mt-8">{action}</div>
            {isGuest && (
              <p className="mt-4 rounded-2xl bg-white/15 p-3 text-sm">
                You are logged in as a guest, {user.name.split(' ')[0]}. Guest accounts cannot list places, so log out and create a host account with a different email.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="page grid gap-5 md:grid-cols-3">
        {hostPerks.map((perk, i) => (
          <Reveal key={perk.title} delay={i * 0.1}>
            <div className="card h-full p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-emerald-100"><Check size={18} /></span>
              <h2 className="mt-4 text-xl font-bold">{perk.title}</h2>
              <p className="mt-1 text-slate-600">{perk.text}</p>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  )
}
