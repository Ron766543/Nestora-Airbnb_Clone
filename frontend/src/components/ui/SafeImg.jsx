import { useState } from 'react'
import { ImageOff } from 'lucide-react'

// Shows a plain placeholder if the image link is missing or broken
export default function SafeImg({ src, alt = '', className = '' }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`grid place-items-center bg-violet-100 text-slate-400 ${className}`}>
        <ImageOff size={28} />
      </div>
    )
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />
}
