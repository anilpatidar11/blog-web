import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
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
  const dispatch      = useDispatch()
  const [params]      = useSearchParams()
  const token         = params.get('token')
  const loading       = useSelector(selectAuthLoading)
  const error         = useSelector(selectAuthError)
  const success       = useSelector(selectAuthSuccess)

  useEffect(() => { dispatch(clearError()); dispatch(clearSuccess()) }, [dispatch])

  return (
    <AuthLayout>
      <div className="mb-6 sm:mb-7">
        <h1 className="font-display text-xl sm:text-[22px] font-bold text-heading tracking-tight">
          Set new password
        </h1>
        <p className="text-muted text-sm font-body mt-1.5">Enter your new password below.</p>
      </div>

      {success && (
        <div className="alert-success mb-5">
          <p className="font-semibold text-sm">Password reset successful!</p>
          <p className="text-xs mt-0.5">{success}</p>
        </div>
      )}

      {error && !success && <div className="mb-4 sm:mb-5"><BackendError error={error} /></div>}

      {!token && !success && (
        <div className="alert-error mb-5">Invalid or missing reset token.</div>
      )}

      {token && !success && (
        <Formik
          initialValues={{ password: '', confirmPassword: '' }}
          validationSchema={resetPasswordSchema}
          onSubmit={({ password }) => dispatch(resetPassword({ token, password }))}
        >
          <Form className="space-y-4">
            <FormField label="New Password"      name="password"        type="password" placeholder="Min 6 chars, 1 number" autoComplete="new-password" />
            <FormField label="Confirm Password"  name="confirmPassword" type="password" placeholder="Repeat new password" autoComplete="new-password" />
            <div className="pt-1">
              <button type="submit" disabled={loading} className="btn">
                {loading ? <><Spinner size={15} /> Resetting...</> : 'Reset Password'}
              </button>
            </div>
          </Form>
        </Formik>
      )}

      {success && (
        <Link to="/login" className="btn mt-3 no-underline block text-center">Go to Login</Link>
      )}
    </AuthLayout>
  )
}