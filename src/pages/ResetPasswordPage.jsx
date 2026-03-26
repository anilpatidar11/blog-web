import { useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { Formik, Form } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { resetPassword, clearError, clearSuccess } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError, selectAuthSuccess } from '../features/auth/authSelectors'
import { resetPasswordSchema } from '../features/auth/authValidation'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/ui/FormField'
import BackendError from '../components/ui/BackendError'
import Spinner from '../components/ui/Spinner'

export default function ResetPasswordPage() {
  const dispatch   = useDispatch()
  const navigate   = useNavigate()
  const [params]   = useSearchParams()
  const token      = params.get('token')
  const loading    = useSelector(selectAuthLoading)
  const error      = useSelector(selectAuthError)
  const success    = useSelector(selectAuthSuccess)

  useEffect(() => { dispatch(clearError()); dispatch(clearSuccess()) }, [dispatch])


  if (!token) {
    return (
      <AuthLayout>
        <div className="text-center py-4">
          <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center bg-amber-50 border border-amber-200">
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="#d97706" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="font-display text-xl font-bold text-heading mb-2">Invalid Link</h2>
          <p className="text-muted text-sm mb-6">No reset token found. Please request a new password reset link.</p>
          <Link to="/forgot-password" className="btn">Request Reset Link</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      {/* Back */}
      <Link to="/login" className="inline-flex items-center gap-1.5 text-muted hover:text-brand-600 text-xs font-body transition-colors mb-6 no-underline">
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Back to login
      </Link>

      <div className="mb-7">
        <h1 className="font-display text-[22px] font-bold text-heading tracking-tight leading-tight">
          Set new password
        </h1>
        <p className="text-muted text-sm font-body mt-1.5">
          Choose a strong password for your account.
        </p>
      </div>

      {/* Success */}
      {success && (
        <div className="alert-success mb-6 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 border border-green-200">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-sm text-green-700">Password reset!</p>
            <p className="text-green-600 text-xs mt-0.5 leading-relaxed">{success}</p>
          </div>
        </div>
      )}

      {error && !success && <div className="mb-5"><BackendError error={error} /></div>}

      {!success && (
        <Formik
          initialValues={{ password: '', confirmPassword: '' }}
          validationSchema={resetPasswordSchema}
          onSubmit={({ password }) => dispatch(resetPassword({ token, password }))}
        >
          <Form className="space-y-4">
            <FormField
              label="New Password"
              name="password"
              type="password"
              placeholder="Min 6 chars, 1 number"
              autoComplete="new-password"
            />
            <FormField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Repeat new password"
              autoComplete="new-password"
            />
            <div className="pt-1">
              <button type="submit" disabled={loading} className="btn">
                {loading ? <><Spinner size={15} /> Resetting...</> : 'Reset Password'}
              </button>
            </div>
          </Form>
        </Formik>
      )}

      {success && (
        <Link to="/login" className="btn mt-2 no-underline">Go to Login</Link>
      )}
    </AuthLayout>
  )
}