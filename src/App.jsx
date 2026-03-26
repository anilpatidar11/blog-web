import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from './features/auth/authSlice'
import { selectIsAdmin } from './features/auth/authSelectors'
import ProtectedRoute from './components/layout/ProtectedRoute'
import GuestRoute from './components/layout/GuestRoute'

// Auth pages
import LoginPage          from './pages/LoginPage'
import RegisterPage       from './pages/RegisterPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage  from './pages/ResetPasswordPage'
import VerifyEmailPage    from './pages/VerifyEmailPage'

// App pages
import DashboardPage  from './pages/DashboardPage'
import ProfilePage    from './pages/ProfilePage'
import AllBlogsPage   from './pages/AllBlogsPage'   
import MyBlogsPage    from './pages/MyBlogsPage'   

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const handler = () => dispatch(logout())
    window.addEventListener('auth:logout', handler)
    return () => window.removeEventListener('auth:logout', handler)
  }, [dispatch])

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        gutter={10}
        toastOptions={{
          duration: 4000,
          style: {
            background: '#111118',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.07)',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '13px',
            borderRadius: '12px',
            padding: '12px 16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          },
          success: { iconTheme: { primary: '#4ade80', secondary: '#111118' } },
          error:   { iconTheme: { primary: '#f87171', secondary: '#111118' } },
        }}
      />

      <Routes>
        {/* Public */}
        <Route path="/verify-email" element={<VerifyEmailPage />} />

        {/* Guest only */}
        <Route element={<GuestRoute />}>
          <Route path="/login"           element={<LoginPage />} />
          <Route path="/register"        element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password"  element={<ResetPasswordPage />} />
        </Route>

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile"   element={<ProfilePage />} />
          <Route path="/all-blogs" element={<AllBlogsPage />} />  
          <Route path="/my-blogs"  element={<MyBlogsPage />} />  
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}