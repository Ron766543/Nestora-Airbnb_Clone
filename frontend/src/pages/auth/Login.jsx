import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import AuthShell from '../../components/ui/AuthShell'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import useAuth from '../../hooks/useAuth'
import { login, loginAdmin } from '../../store/slices/authSlice'
import { showToast } from '../../store/slices/uiSlice'
import { homeFor } from '../../lib/utils'

export default function Login({ adminOnly = false }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Someone who is already logged in has no business here
  if (user) return <Navigate to={homeFor(user.role)} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const loginAction = adminOnly ? loginAdmin : login
      const loggedIn = await dispatch(loginAction({ email: email.trim().toLowerCase(), password })).unwrap()
      dispatch(showToast(`Welcome back, ${loggedIn.name.split(' ')[0]}`))
      navigate(location.state?.from || homeFor(loggedIn.role), { replace: true })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  const needsVerification = error.toLowerCase().includes('verify')

  return (
    <AuthShell
      title={adminOnly ? 'Administrator sign in' : 'Welcome back'}
      subtitle={adminOnly ? 'Sign in with an administrator account.' : 'Log in to see your trips and bookings.'}
      footer={adminOnly ? null : <>New here? <Link to="/register" className="font-bold underline">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        <Field label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />

        <ErrorNote message={error} />
        {needsVerification && (
          <Link to="/verify-email" state={{ email }} className="block text-sm font-semibold underline">Enter my verification code</Link>
        )}

        <button disabled={saving} className="btn w-full btn-primary">{saving ? 'Logging in' : 'Log in'}</button>
        <Link to="/forgot-password" className="block text-center text-sm font-semibold underline">Forgot your password?</Link>
      </form>
    </AuthShell>
  )
}
