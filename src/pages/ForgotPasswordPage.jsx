import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Formik, Form } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { forgotPassword, clearError, clearSuccess } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError, selectAuthSuccess } from '../features/auth/authSelectors'
import { forgotPasswordSchema } from '../features/auth/authValidation'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/ui/FormField'
import BackendError from '../components/ui/BackendError'
import Spinner from '../components/ui/Spinner'

export default function ForgotPasswordPage() {
  const dispatch = useDispatch()
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)
  const success  = useSelector(selectAuthSuccess)

  useEffect(() => { dispatch(clearError()); dispatch(clearSuccess()) }, [dispatch])

  return (
    <AuthLayout>
      <Link to="/login" className="inline-flex items-center gap-1.5 text-muted hover:text-brand-600 text-xs font-body transition-colors mb-5 sm:mb-6 no-underline">
        <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
        </svg>
        Back to login
      </Link>

      <div className="mb-6 sm:mb-7">
        <h1 className="font-display text-xl sm:text-[22px] font-bold text-heading tracking-tight leading-tight">
          Forgot your password?
        </h1>
        <p className="text-muted text-sm font-body mt-1.5">
          Enter your email and we&apos;ll send a reset link.
        </p>
      </div>

      {success && (
        <div className="alert-success mb-5 flex items-start gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 border border-green-200">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-sm text-green-700">Check your inbox</p>
            <p className="text-green-600 text-xs mt-0.5 leading-relaxed">{success}</p>
          </div>
        </div>
      )}

      {error && !success && <div className="mb-4 sm:mb-5"><BackendError error={error} /></div>}

      {!success && (
        <Formik
          initialValues={{ email: '' }}
          validationSchema={forgotPasswordSchema}
          onSubmit={({ email }) => dispatch(forgotPassword(email))}
        >
          <Form className="space-y-4">
            <FormField label="Email Address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
            <div className="pt-1">
              <button type="submit" disabled={loading} className="btn">
                {loading ? <><Spinner size={15} /> Sending link...</> : 'Send Reset Link'}
              </button>
            </div>
          </Form>
        </Formik>
      )}

      {success && (
        <Link to="/login" className="btn mt-3 no-underline block text-center">Back to Login</Link>
      )}
    </AuthLayout>
  )
}