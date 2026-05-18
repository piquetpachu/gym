import { Navigate } from 'react-router-dom'

import { useAuthStore } from '../store/authStore'

export default function AdminRoute({ children }) {
  const profile = useAuthStore((state) => state.profile)

  if (profile?.role !== 'admin') {
    return <Navigate to="/" />
  }

  return children
}