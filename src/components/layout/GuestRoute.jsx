import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import { selectIsAuth } from '../../features/auth/authSelectors'


export default function GuestRoute() {
  const isAuth = useSelector(selectIsAuth)
  return isAuth ? <Navigate to="/dashboard" replace /> : <Outlet />
}