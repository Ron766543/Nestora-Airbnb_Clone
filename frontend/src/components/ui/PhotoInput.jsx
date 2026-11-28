import { useEffect, useState } from 'react'
import { Camera } from 'lucide-react'
import Avatar from './Avatar'

// Round photo with a button to choose a new one. Gives the chosen file back through onChange.
export default function PhotoInput({ name, currentUrl, file, onChange, required }) {
  const [preview, setPreview] = useState('')

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview)
    }
  }, [preview])

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0] || null
    setPreview(selectedFile ? URL.createObjectURL(selectedFile) : '')
    onChange(selectedFile)
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar name={name} src={preview || currentUrl} size="lg" />
      <label className="btn cursor-pointer py-1.5! text-sm">
        <Camera size={16} /> {file || currentUrl ? 'Change photo' : 'Choose photo'}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={required && !file}
          onChange={handleFileChange}
          className="sr-only"
        />
      </label>
    </div>
  )
}
