import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { verifyEmail } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError, selectAuthSuccess } from '../features/auth/authSelectors'
import AuthLayout from '../components/layout/AuthLayout'
import Spinner from '../components/ui/Spinner'

function StatusIcon({ type }) {
  const base = 'w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5'
  const cfg = {
    loading: { cls: `${base} bg-brand-50 border border-brand-200` },
    success: { cls: `${base} bg-green-50 border border-green-200` },
    error:   { cls: `${base} bg-red-50 border border-red-200` },
    warn:    { cls: `${base} bg-amber-50 border border-amber-200` },
  }
  return (
    <div className={cfg[type].cls}>
      {type === 'loading' && <span className="text-brand-500"><Spinner size={26} /></span>}
      {type === 'success' && (
        <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="#16a34a" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
        </svg>
      )}
      {type === 'error' && (
        <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="#dc2626" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
        </svg>
      )}
      {type === 'warn' && (
        <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="#d97706" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
        </svg>
      )}
    </div>
  )
}

export default function VerifyEmailPage() {
  const dispatch = useDispatch()
  const [params] = useSearchParams()
  const token    = params.get('token')
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)
  const success  = useSelector(selectAuthSuccess)
  const called   = useRef(false)

  useEffect(() => {
    if (token && !called.current) {
      called.current = true
      dispatch(verifyEmail(token))
    }
  }, [token, dispatch])

  return (
    <AuthLayout>
      <div className="text-center py-4">
        {loading && (
          <>
            <StatusIcon type="loading" />
            <h2 className="font-display text-xl font-bold text-heading mb-2">Verifying your email</h2>
            <p className="text-muted text-sm">Please wait, this takes just a second...</p>
          </>
        )}
        {!loading && success && (
          <>
            <StatusIcon type="success" />
            <h2 className="font-display text-xl font-bold text-heading mb-2">Email Verified!</h2>
            <p className="text-muted text-sm mb-6 leading-relaxed">{success}<br />You can now log in to your account.</p>
            <Link to="/login" className="btn">Go to Login</Link>
          </>
        )}
        {!loading && error && (
          <>
            <StatusIcon type="error" />
            <h2 className="font-display text-xl font-bold text-heading mb-2">Verification Failed</h2>
            <p className="text-muted text-sm mb-1">{error.message}</p>
            <p className="text-muted text-xs mb-6">The link may have expired. Register again to get a new link.</p>
            <Link to="/register" className="btn">Back to Register</Link>
          </>
        )}
        {!loading && !error && !success && !token && (
          <>
            <StatusIcon type="warn" />
            <h2 className="font-display text-xl font-bold text-heading mb-2">Invalid Link</h2>
            <p className="text-muted text-sm mb-6">No verification token found in this URL.</p>
            <Link to="/register" className="btn">Back to Register</Link>
          </>
        )}
      </div>
    </AuthLayout>
  )
}