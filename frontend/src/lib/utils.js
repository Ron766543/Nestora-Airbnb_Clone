import { propertyTypes } from '../data/seed'

export const defaultAvatar = (name) =>
  `https://ui-avatars.com/api/?background=ede9fe&color=6d28d9&bold=true&name=${encodeURIComponent(name || 'Guest')}`

export const typeLabel = (value) => propertyTypes.find((t) => t.value === value)?.label || value

export const homeFor = (role) => (role === 'admin' ? '/admin' : role === 'host' ? '/host' : '/')

export const bookingStatus = {
  PENDING: { label: 'Pending', color: 'bg-amber-100 text-amber-700' },
  CONFIRMED: { label: 'Confirmed', color: 'bg-emerald-100 text-emerald-700' },
  COMPLETED: { label: 'Completed', color: 'bg-sky-100 text-sky-700' },
  CANCELLED: { label: 'Cancelled', color: 'bg-slate-100 text-slate-600' },
}

// DRAFT means "waiting for an admin to approve it"
export const listingStatus = {
  DRAFT: { label: 'In review', color: 'bg-amber-100 text-amber-700' },
  PUBLISHED: { label: 'Live', color: 'bg-emerald-100 text-emerald-700' },
  UNAVAILABLE: { label: 'Hidden', color: 'bg-slate-100 text-slate-600' },
}

export const userStatus = {
  active: { label: 'Active', color: 'bg-emerald-100 text-emerald-700' },
  inactive: { label: 'Inactive', color: 'bg-slate-100 text-slate-600' },
  blocked: { label: 'Blocked', color: 'bg-rose-100 text-rose-700' },
}

export const roleInfo = {
  guest: { label: 'Guest', color: 'bg-sky-100 text-sky-700' },
  host: { label: 'Host', color: 'bg-violet-100 text-violet-700' },
  admin: { label: 'Admin', color: 'bg-rose-100 text-rose-700' },
}
