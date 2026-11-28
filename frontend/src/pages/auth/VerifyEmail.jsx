import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import AuthShell from '../../components/ui/AuthShell'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import { authApi } from '../../api/auth.api'
import { showToast } from '../../store/slices/uiSlice'

export default function VerifyEmail() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState(location.state?.email || '')
  const [otp, setOtp] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await authApi.verifyEmail(email.trim().toLowerCase(), otp.trim())
      dispatch(showToast('Email verified, you can log in now'))
      navigate('/login')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <AuthShell
      title="Check your email"
      footer={<Link to="/login" className="font-bold underline">Back to log in</Link>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="rounded-2xl bg-emerald-50 p-3 text-sm">We emailed you a 6 digit code. It works for 5 minutes.</p>
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field label="Verification code" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} required autoComplete="one-time-code" />
        <ErrorNote message={error} />
        <button disabled={saving} className="btn w-full btn-primary">{saving ? 'Checking' : 'Verify email'}</button>
      </form>
    </AuthShell>
  )
}
