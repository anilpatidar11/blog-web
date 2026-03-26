import { useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Formik, Form } from 'formik'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearError } from '../features/auth/authSlice'
import { selectAuthLoading, selectAuthError, selectIsAuth } from '../features/auth/authSelectors'
import { loginSchema } from '../features/auth/authValidation'
import AuthLayout from '../components/layout/AuthLayout'
import FormField from '../components/ui/FormField'
import BackendError from '../components/ui/BackendError'
import Spinner from '../components/ui/Spinner'

export default function LoginPage() {
  const dispatch  = useDispatch()
  const navigate  = useNavigate()
  const location  = useLocation()
  const loading   = useSelector(selectAuthLoading)
  const error     = useSelector(selectAuthError)
  const isAuth    = useSelector(selectIsAuth)
  const from      = location.state?.from?.pathname || '/dashboard'

  useEffect(() => { if (isAuth) navigate(from, { replace: true }) }, [isAuth, navigate, from])
  useEffect(() => { dispatch(clearError()) }, [dispatch])

  return (
    <AuthLayout>
      {/* Heading */}
      <div className="mb-7">
        <h1 className="font-display text-[22px] font-bold text-heading tracking-tight leading-tight">
          Welcome back
        </h1>
        <p className="text-muted text-sm font-body mt-1.5">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="text-brand-600 hover:text-brand-700 font-semibold transition-colors">
            Sign up free
          </Link>
        </p>
      </div>

      {error && <div className="mb-5"><BackendError error={error} /></div>}

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={loginSchema}
        onSubmit={(values) => dispatch(loginUser(values))}
      >
        <Form className="space-y-4">
          <FormField label="Email Address" name="email" type="email" placeholder="you@example.com" autoComplete="email" />

          <div className="space-y-1">
            <FormField label="Password" name="password" type="password" placeholder="Your password" autoComplete="current-password" />
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-[11px] text-muted hover:text-brand-600 transition-colors font-body mt-1">
                Forgot password?
              </Link>
            </div>
          </div>

          <div className="pt-1">
            <button type="submit" disabled={loading} className="btn">
              {loading ? <><Spinner size={15} /> Signing in...</> : 'Sign In'}
            </button>
          </div>
        </Form>
      </Formik>

      {/* Hint */}
      <div className="mt-6 px-4 py-3 rounded-xl bg-brand-50 border border-brand-100">
        <p className="text-muted text-[11px] font-body text-center leading-relaxed">
          New user? Check your inbox for a{' '}
          <span className="text-brand-600 font-medium">verification email</span>
          {' '}before logging in.
        </p>
      </div>
    </AuthLayout>
  )
}