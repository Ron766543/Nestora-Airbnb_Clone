import { NavLink, Outlet } from 'react-router-dom'
import { BarChart3, CalendarCheck, Home, ListChecks, Users } from 'lucide-react'

const menus = {
  host: [
    { to: '/host', label: 'Overview', icon: BarChart3, end: true },
    { to: '/host/listings', label: 'My listings', icon: Home },
    { to: '/host/bookings', label: 'Bookings', icon: CalendarCheck },
  ],
  admin: [
    { to: '/admin', label: 'Overview', icon: BarChart3, end: true },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/listings', label: 'Listings', icon: ListChecks },
    { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  ],
}

export default function DashboardLayout({ role }) {
  return (
    <div className="page grid gap-6 py-8 lg:grid-cols-[220px_1fr]">
      <nav className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:self-start">
        {menus[role].map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200 px-4 py-2.5 font-semibold transition ${isActive ? 'bg-violet-100 shadow-md shadow-violet-200/60' : 'bg-white hover:bg-violet-100'}`
            }
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
      <div className="min-w-0"><Outlet /></div>
    </div>
  )
}
