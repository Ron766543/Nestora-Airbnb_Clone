import { NavLink } from 'react-router-dom'

// A text link with an underline that grows from the middle on hover
export default function NavItem({ to, children, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative cursor-pointer py-1 text-slate-800 transition-colors duration-300 after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:-translate-x-1/2 after:rounded-full after:bg-violet-600 after:transition-all after:duration-300 hover:text-violet-900 hover:after:w-full ${isActive ? 'text-violet-900 after:w-full' : 'after:w-0'}`
      }
    >
      {children}
    </NavLink>
  )
}
