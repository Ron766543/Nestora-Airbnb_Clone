import { useEffect, useMemo } from 'react'
import { ImagePlus, X } from 'lucide-react'

const MAX_IMAGES = 10
const MAX_SIZE = 5 * 1024 * 1024
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

// Photos for a listing. "saved" are already uploaded, "files" are new ones waiting to be sent.
export default function ImagePicker({ saved, files, onRemoveSaved, onFilesChange, onProblem }) {
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files])

  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews])

  const total = saved.length + files.length

  const handleChoose = (e) => {
    const chosen = Array.from(e.target.files)
    e.target.value = ''

    if (chosen.some((f) => !TYPES.includes(f.type))) return onProblem('Only JPG, PNG and WEBP photos are allowed.')
    if (chosen.some((f) => f.size > MAX_SIZE)) return onProblem('Each photo must be 5 MB or smaller.')
    if (total + chosen.length > MAX_IMAGES) return onProblem(`You can add up to ${MAX_IMAGES} photos.`)

    onProblem('')
    onFilesChange([...files, ...chosen])
  }

  const removeNew = (index) => onFilesChange(files.filter((_, i) => i !== index))

  const tileClass = 'relative aspect-square overflow-hidden rounded-2xl border border-slate-200'
  const removeButton = 'absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full border border-slate-200 bg-white hover:bg-rose-100'

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {saved.map((image, i) => (
          <div key={image.publicId} className={tileClass}>
            <img src={image.url} alt="" className="h-full w-full object-cover" />
            {i === 0 && files.length === 0 && <span className="absolute bottom-1.5 left-1.5 rounded-full bg-violet-100 px-2 text-xs font-bold">Cover</span>}
            <button type="button" onClick={() => onRemoveSaved(image.publicId)} aria-label="Remove photo" className={removeButton}><X size={14} /></button>
          </div>
        ))}

        {previews.map((url, i) => (
          <div key={url} className={tileClass}>
            <img src={url} alt="" className="h-full w-full object-cover" />
            <button type="button" onClick={() => removeNew(i)} aria-label="Remove photo" className={removeButton}><X size={14} /></button>
          </div>
        ))}

        {total < MAX_IMAGES && (
          <label className="grid aspect-square cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50 text-center text-sm font-semibold transition hover:bg-violet-100">
            <span className="flex flex-col items-center gap-1"><ImagePlus size={22} /> Add photos</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handleChoose} className="sr-only" />
          </label>
        )}
      </div>
      <p className="mt-2 text-xs text-slate-500">{total} of {MAX_IMAGES} photos. JPG, PNG or WEBP, up to 5 MB each. The first one is the cover.</p>
    </div>
  )
}
