import { defaultAvatar } from '../../lib/utils'

const sizes = { sm: 'h-9 w-9', md: 'h-10 w-10', lg: 'h-16 w-16' }

export default function Avatar({ name, src, size = 'md' }) {
  return (
    <img
      src={src || defaultAvatar(name)}
      alt={name || 'Profile'}
      onError={(e) => { e.currentTarget.src = defaultAvatar(name) }}
      className={`shrink-0 rounded-full border border-slate-200 bg-violet-100 object-cover ${sizes[size]}`}
    />
  )
}
