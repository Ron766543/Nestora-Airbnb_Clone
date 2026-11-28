import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/ui/AuthShell'
import Field from '../../components/ui/Field'
import ErrorNote from '../../components/ui/ErrorNote'
import { authApi } from '../../api/auth.api'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const cleanEmail = email.trim().toLowerCase()
      await authApi.forgotPassword(cleanEmail)
      navigate('/reset-password', { state: { email: cleanEmail } })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your email and we will send you a code."
      footer={<Link to="/login" className="font-bold underline">Back to log in</Link>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <ErrorNote message={error} />
        <button disabled={saving} className="btn w-full btn-primary">{saving ? 'Sending' : 'Send code'}</button>
      </form>
    </AuthShell>
  )
}
