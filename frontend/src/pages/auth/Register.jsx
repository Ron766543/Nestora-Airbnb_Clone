import { useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import AuthShell from '../../components/ui/AuthShell'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import PhotoInput from '../../components/ui/PhotoInput'
import useAuth from '../../hooks/useAuth'
import { authApi } from '../../api/auth.api'
import { homeFor } from '../../lib/utils'

const accountTypes = [
  { value: 'guest', title: 'I want to book stays', text: 'Search, save and book places' },
  { value: 'host', title: 'I want to host', text: 'List your place and earn' },
]

export default function Register() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { user } = useAuth()

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: params.get('role') === 'host' ? 'host' : 'guest' })
  const [photo, setPhoto] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  if (user) return <Navigate to={homeFor(user.role)} replace />

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const email = form.email.trim().toLowerCase()

      // The photo is a file, so the account is sent as a form
      const data = new FormData()
      data.append('name', form.name.trim())
      data.append('email', email)
      data.append('phone', form.phone.trim())
      data.append('password', form.password)
      data.append('role', form.role)
      data.append('profileImage', photo)

      await authApi.register(data)
      navigate('/verify-email', { state: { email } })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <AuthShell
      title="Create your account"
      footer={<>Already have an account? <Link to="/login" className="font-bold underline">Log in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          {accountTypes.map((type) => (
            <button
              type="button"
              key={type.value}
              onClick={() => setForm({ ...form, role: type.value })}
              aria-pressed={form.role === type.value}
              className={`rounded-2xl border border-slate-200 p-3 text-left transition ${form.role === type.value ? 'bg-violet-100 shadow-md shadow-violet-200/60' : 'bg-white'}`}
            >
              <p className="font-bold">{type.title}</p>
              <p className="text-sm text-slate-600">{type.text}</p>
            </button>
          ))}
        </div>

        <Field label="Full name" value={form.name} onChange={update('name')} required autoComplete="name" />
        <Field label="Email" type="email" value={form.email} onChange={update('email')} required autoComplete="email" />
        <Field label="Phone number" type="tel" value={form.phone} onChange={update('phone')} required autoComplete="tel" />
        <Field label="Password" type="password" minLength={8} value={form.password} onChange={update('password')} required hint="At least 8 characters" autoComplete="new-password" />

        <div>
          <p className="mb-1.5 text-sm font-semibold">Profile photo</p>
          <PhotoInput name={form.name} file={photo} onChange={setPhoto} required />
        </div>

        <ErrorNote message={error} />
        <button disabled={saving} className="btn w-full btn-primary">{saving ? 'Creating account' : 'Create account'}</button>
      </form>
    </AuthShell>
  )
}
