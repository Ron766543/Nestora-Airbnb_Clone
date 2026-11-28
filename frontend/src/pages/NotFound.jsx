import { Link } from 'react-router-dom'
import { MapPinOff } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState'

export default function NotFound() {
  return (
    <div className="page py-20">
      <EmptyState icon={MapPinOff} title="This page does not exist" text="The link might be old, or the address has a typo.">
        <Link to="/" className="btn btn-soft">Back to home</Link>
      </EmptyState>
    </div>
  )
}
