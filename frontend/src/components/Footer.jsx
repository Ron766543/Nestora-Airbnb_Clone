import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6'

const socials = [
  { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com' },
  { name: 'X', icon: FaXTwitter, href: 'https://x.com' },
  { name: 'Facebook', icon: FaFacebookF, href: 'https://facebook.com' },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-900 text-white">
      <div className="page flex flex-col gap-8 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-3xl font-bold">Stayz</p>
          <p className="mt-1 text-sm text-white/70">Find a stay that fits your vibe.</p>
        </div>

        <nav className="flex gap-6 text-sm font-semibold">
          <Link to="/explore" className="hover:text-violet-300">Explore stays</Link>
          <Link to="/become-host" className="hover:text-violet-300">Become a host</Link>
        </nav>

        <ul className="flex gap-3">
          {socials.map(({ name, icon: Icon, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:text-violet-300">
                <Icon size={16} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
