import { useSelector } from 'react-redux'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { selectIsAuth, selectUser } from '../../features/auth/authSelectors'

export default function ProtectedRoute() {
  const isAuth   = useSelector(selectIsAuth)
  const user     = useSelector(selectUser)
  const location = useLocation()


  if (!isAuth) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }


  if (location.pathname.startsWith("/admin") && user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}