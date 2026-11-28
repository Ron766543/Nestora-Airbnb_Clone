import { Link, Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ShieldAlert } from 'lucide-react'
import Spinner from './ui/Spinner'
import EmptyState from './ui/EmptyState'
import { homeFor } from '../lib/utils'

// Only lets people with one of the given roles see the page
export default function ProtectedRoute({ roles, children, loginPath = '/login' }) {
  const { user, ready } = useSelector((s) => s.auth)
  const location = useLocation()

  if (!ready) return <Spinner />
  if (!user) return <Navigate to={loginPath} state={{ from: location.pathname }} replace />

  if (!roles.includes(user.role)) {
    return (
      <div className="page py-16">
        <EmptyState icon={ShieldAlert} title="This page is not for your account type" text={`You are logged in as a ${user.role}.`}>
          <Link to={homeFor(user.role)} className="btn btn-soft">Go to my home</Link>
        </EmptyState>
      </div>
    )
  }

  return children
}
