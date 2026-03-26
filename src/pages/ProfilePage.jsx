import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { updateProfile, uploadProfilePic } from '../features/auth/authSlice'
import { selectUser, selectAuthLoading, selectAuthError } from '../features/auth/authSelectors'
import AppLayout from '../components/layout/AppLayout'
import BackendError from '../components/ui/BackendError'
import Spinner from '../components/ui/Spinner'

const profileSchema = Yup.object({
  name:        Yup.string().min(2, 'At least 2 chars').max(50).required('Name is required'),
  dateOfBirth: Yup.string().optional(),
  gender:      Yup.string().oneOf(['male', 'female', 'other', '']).optional(),
  state:       Yup.string().optional(),
  city:        Yup.string().optional(),
})

function FieldWrap({ label, name, children }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}</label>
      {children}
      <ErrorMessage name={name}>
        {msg => (
          <p className="flex items-center gap-1.5 text-xs mt-1.5 text-red-500">
            <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="flex-shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            {msg}
          </p>
        )}
      </ErrorMessage>
    </div>
  )
}

export default function ProfilePage() {
  const dispatch    = useDispatch()
  const user        = useSelector(selectUser)
  const loading     = useSelector(selectAuthLoading)
  const error       = useSelector(selectAuthError)
  const fileRef     = useRef(null)
  const [preview,   setPreview]   = useState(null)
  const [uploading, setUploading] = useState(false)

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)
    await dispatch(uploadProfilePic(fd))
    setUploading(false)
    setPreview(null)
  }

  const handleSubmit = (values) => {
    const cleaned = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== ''))
    dispatch(updateProfile({ id: user._id, data: cleaned }))
  }

  const initialValues = {
    name:        user?.name        || '',
    dateOfBirth: user?.dateOfBirth ? user.dateOfBirth.split('T')[0] : '',
    gender:      user?.gender      || '',
    state:       user?.state       || '',
    city:        user?.city        || '',
  }

const avatarSrc = preview || (user?.profilePic ? `${user.profilePic}?t=${Date.now()}` : null)
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto animate-fade-up">

        <div className="mb-5 sm:mb-6">
          <h1 className="font-display font-bold text-xl sm:text-2xl text-heading tracking-tight mb-1">My Profile</h1>
          <p className="text-muted text-sm font-body">Update your personal information</p>
        </div>

        {/* Profile picture card */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 sm:p-6 mb-4 sm:mb-5">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden ring-2 ring-brand-200"
                style={{ width: 72, height: 72 }}>
                {avatarSrc
                  ? <img src={avatarSrc} alt="avatar" className="w-full h-full object-cover" />
                  : (
                    <div className="w-full h-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold font-display"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                      {user?.name?.[0]?.toUpperCase()}
                    </div>
                  )}
              </div>
              {uploading && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-2xl">
                  <Spinner size={20} />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <p className="font-display font-semibold text-base text-heading mb-0.5">Profile Photo</p>
              <p className="text-muted text-xs font-body mb-3">JPG, PNG or WebP · max 10MB</p>
              <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium font-body text-brand-600 bg-brand-50 border border-brand-200 hover:bg-brand-100 transition-colors disabled:opacity-50 cursor-pointer">
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                {uploading ? 'Uploading...' : 'Change Photo'}
              </button>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 sm:p-6">
          {error && <div className="mb-4 sm:mb-5"><BackendError error={error} /></div>}

          <Formik initialValues={initialValues} enableReinitialize validationSchema={profileSchema} onSubmit={handleSubmit}>
            {() => (
              <Form className="space-y-4 sm:space-y-5">

                {/* Email — read only */}
                <div>
                  <label className="field-label">Email Address</label>
                  <div className="input flex items-center gap-2.5 cursor-not-allowed opacity-60">
                    <svg width="14" height="14" className="text-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25z" />
                    </svg>
                    <span className="text-sm text-muted truncate">{user?.email}</span>
                  </div>
                </div>

                <FieldWrap label="Full Name" name="name">
                  <Field name="name" placeholder="Your full name" className="input" id="name" />
                </FieldWrap>

                {/* DOB + Gender — stack on very small screens */}
                <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                  <FieldWrap label="Date of Birth" name="dateOfBirth">
                    <Field name="dateOfBirth" type="date" className="input" id="dateOfBirth" />
                  </FieldWrap>
                  <FieldWrap label="Gender" name="gender">
                    <Field as="select" name="gender" id="gender" className="input cursor-pointer">
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Field>
                  </FieldWrap>
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-2 gap-4">
                  <FieldWrap label="State" name="state">
                    <Field name="state" placeholder="Your state" className="input" id="state" />
                  </FieldWrap>
                  <FieldWrap label="City" name="city">
                    <Field name="city" placeholder="Your city" className="input" id="city" />
                  </FieldWrap>
                </div>

                <div className="pt-1">
                  <button type="submit" disabled={loading} className="btn">
                    {loading ? <><Spinner size={15} /> Saving...</> : 'Save Changes'}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </AppLayout>
  )
}