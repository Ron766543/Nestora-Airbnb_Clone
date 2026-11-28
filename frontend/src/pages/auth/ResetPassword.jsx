import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import AuthShell from '../../components/ui/AuthShell'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import { authApi } from '../../api/auth.api'
import { showToast } from '../../store/slices/uiSlice'

// Two small steps: type the code we emailed, then choose a new password
export default function ResetPassword() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const email = useLocation().state?.email

  const [otp, setOtp] = useState('')
  const [resetToken, setResetToken] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Opened without going through the forgot password page
  if (!email) return <Navigate to="/forgot-password" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (!resetToken) {
        const data = await authApi.verifyResetOtp(email, otp.trim())
        setResetToken(data.resetToken)
        setSaving(false)
        return
      }

      await authApi.resetPassword({ email, resetToken, newPassword })
      dispatch(showToast('Password changed, please log in'))
      navigate('/login')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <AuthShell
      title="Choose a new password"
      footer={<Link to="/login" className="font-bold underline">Back to log in</Link>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {!resetToken ? (
          <>
            <p className="rounded-2xl bg-emerald-50 p-3 text-sm">If an account exists for {email}, a code is on its way.</p>
            <Field label="6 digit code" inputMode="numeric" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} required autoComplete="one-time-code" />
          </>
        ) : (
          <Field label="New password" type="password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required hint="At least 8 characters" autoComplete="new-password" />
        )}

        <ErrorNote message={error} />
        <button disabled={saving} className="btn w-full btn-primary">
          {saving ? 'Please wait' : resetToken ? 'Save new password' : 'Check code'}
        </button>
      </form>
    </AuthShell>
  )
}
