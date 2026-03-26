import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Formik, Form } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, clearError, clearSuccess } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError, selectAuthSuccess } from '../features/auth/authSelectors'
import { registerSchema } from '../features/auth/authValidation'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/ui/FormField'
import BackendError from '../components/ui/BackendError'
import Spinner from '../components/ui/Spinner'

export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)
  const success  = useSelector(selectAuthSuccess)

  useEffect(() => { dispatch(clearError()); dispatch(clearSuccess()) }, [dispatch])

  return (
    <AuthLayout>
      {/* Heading */}
      <div className="mb-7">
        <h1 className="font-display text-[22px] font-bold text-heading tracking-tight leading-tight">
          Create your account
        </h1>
        <p className="text-muted text-sm font-body mt-1.5">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-600 hover:text-brand-700 font-semibold transition-colors">
            Sign in
          </Link>
        </p>
      </div>

      {/* Success state */}
      {success && (
        <div className="alert-success mb-6 flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 border border-green-200">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-sm text-green-700">Check your inbox!</p>
            <p className="text-green-600 text-xs mt-0.5 leading-relaxed">{success}</p>
          </div>
        </div>
      )}

      {error && !success && <div className="mb-5"><BackendError error={error} /></div>}

      {!success && (
        <Formik
          initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
          validationSchema={registerSchema}
          onSubmit={(values) => dispatch(registerUser(values))}
        >
          <Form className="space-y-4">
            <FormField label="Full Name"     name="name"            placeholder="Your full name"     />
            <FormField label="Email Address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
            <FormField label="Password"      name="password" type="password" placeholder="Min 6 chars, 1 number" autoComplete="new-password" />
            <FormField label="Confirm Password" name="confirmPassword" type="password" placeholder="Repeat your password" autoComplete="new-password" />

            <div className="pt-1">
              <button type="submit" disabled={loading} className="btn">
                {loading ? <><Spinner size={15} /> Creating account...</> : 'Create Account'}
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