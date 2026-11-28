import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Ban, CheckCircle2, Search, Trash2 } from 'lucide-react'
import Avatar from '../../components/ui/Avatar'
import StatusPill from '../../components/ui/StatusPill'
import ErrorNote from '../../components/ui/ErrorNote'
import Spinner from '../../components/ui/Spinner'
import useAuth from '../../hooks/useAuth'
import { changeUserStatus, fetchUsers, removeUser } from '../../store/slices/authSlice'
import { showToast } from '../../store/slices/uiSlice'
import { isLoading } from '../../store/trackStatus'
import { formatDate } from '../../utils/formatDate'
import { roleInfo, userStatus } from '../../lib/utils'

const roleTabs = [
  { key: 'all', label: 'All' },
  { key: 'guest', label: 'Guests' },
  { key: 'host', label: 'Hosts' },
  { key: 'admin', label: 'Admins' },
]

export default function AdminUsers() {
  const dispatch = useDispatch()
  const { user: me } = useAuth()
  const { users, usersStatus, usersError } = useSelector((state) => state.auth)
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  if (isLoading(usersStatus)) return <Spinner />

  const rows = users.filter(
    (u) => (role === 'all' || u.role === role) && `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  )

  const run = async (action, message) => {
    try {
      await dispatch(action).unwrap()
      dispatch(showToast(message))
    } catch (err) {
      dispatch(showToast(err.message))
    }
  }

  const toggleBlock = (u) => {
    const status = u.status === 'blocked' ? 'active' : 'blocked'
    run(changeUserStatus({ id: u._id, status }), status === 'blocked' ? `${u.name} blocked` : `${u.name} unblocked`)
  }

  const remove = (u) => {
    if (window.confirm(`Delete ${u.name}? This cannot be undone.`)) run(removeUser(u._id), 'User deleted')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Users ({users.length})</h1>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or email" className="input pl-10!" aria-label="Search users" />
        </label>
        {roleTabs.map((t) => (
          <button key={t.key} onClick={() => setRole(t.key)} className={`chip ${role === t.key ? 'chip-on' : ''}`}>{t.label}</button>
        ))}
      </div>

      <div className="mt-6"><ErrorNote message={usersError} onRetry={() => dispatch(fetchUsers())} /></div>

      <div className="card mt-2 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-violet-100">
            <tr>
              {['User', 'Role', 'Joined', 'Status', ''].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u._id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={u.name} src={u.profileImage} size="sm" />
                    <div>
                      <p className="font-bold">{u.name}</p>
                      <p className="text-slate-500">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3"><StatusPill info={roleInfo[u.role]} /></td>
                <td className="px-4 py-3">{formatDate(u.createdAt)}</td>
                <td className="px-4 py-3"><StatusPill info={userStatus[u.status]} /></td>
                <td className="px-4 py-3">
                  {u.role !== 'admin' && u._id !== me.id && (
                    <div className="flex justify-end gap-2">
                      <button onClick={() => toggleBlock(u)} className="btn px-3! py-1.5! text-xs">
                        {u.status === 'blocked' ? <><CheckCircle2 size={14} /> Unblock</> : <><Ban size={14} /> Block</>}
                      </button>
                      <button onClick={() => remove(u)} aria-label={`Delete ${u.name}`} className="grid h-8 w-8 place-items-center rounded-full bg-rose-50 text-rose-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-100 hover:shadow-md hover:shadow-rose-200/60">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="p-8 text-center text-slate-600">No users match.</p>}
      </div>
    </div>
  )
}
