import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { hideToast } from '../../store/slices/uiSlice'

export default function Toast() {
  const dispatch = useDispatch()
  const { toast, toastId } = useSelector((state) => state.ui)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => dispatch(hideToast()), 2800)
    return () => clearTimeout(timer)
  }, [toastId, toast, dispatch])

  if (!toast) return null

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-50 animate-toast rounded-full border border-slate-200 bg-slate-900 px-6 py-3 font-semibold text-white shadow-lg"
    >
      {toast}
    </div>
  )
}
