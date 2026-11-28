import { useState } from 'react'
import { useDispatch } from 'react-redux'
import PhotoInput from '../components/ui/PhotoInput'
import Field from '../components/ui/Field'
import ErrorNote from '../components/ui/ErrorNote'
import StatusPill from '../components/ui/StatusPill'
import useAuth from '../hooks/useAuth'
import { updateProfile } from '../store/slices/authSlice'
import { showToast } from '../store/slices/uiSlice'
import { roleInfo } from '../lib/utils'

export default function Profile() {
  const dispatch = useDispatch()
  const { user } = useAuth()

  const [form, setForm] = useState({ name: user.name, phone: user.phone || '' })
  const [photo, setPhoto] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const body = new FormData()
      body.append('name', form.name.trim())
      body.append('phone', form.phone.trim())
      if (photo) body.append('profileImage', photo)

      await dispatch(updateProfile(body)).unwrap()
      setPhoto(null)
      dispatch(showToast('Profile saved'))
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="page max-w-xl py-10">
      <div className="card p-6 sm:p-8">
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-sm text-slate-600">{user.email}</p>
        <div className="mt-1"><StatusPill info={roleInfo[user.role]} /></div>
        <div className="mt-5"><PhotoInput name={user.name} currentUrl={user.profileImage} file={photo} onChange={setPhoto} /></div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Field label="Full name" value={form.name} onChange={update('name')} required />
          <Field label="Phone number" type="tel" value={form.phone} onChange={update('phone')} required />
          <ErrorNote message={error} />
          <button disabled={saving} className="btn btn-primary">{saving ? 'Saving' : 'Save changes'}</button>
        </form>
      </div>
    </div>
  )
}
