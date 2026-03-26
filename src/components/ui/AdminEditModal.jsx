import { useDispatch, useSelector } from 'react-redux'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { adminUpdateUser } from '../../features/auth/authSlice'
import { selectAuthLoading, selectAuthError } from '../../features/auth/authSelectors'
import { Modal } from '../../pages/DashboardPage'
import BackendError from './BackendError'
import Spinner from './Spinner'

const schema = Yup.object({
  name:   Yup.string().min(2, 'At least 2 chars').max(50).required('Name is required'),
  role:   Yup.string().oneOf(['user', 'admin']).required(),
  gender: Yup.string().oneOf(['male', 'female', 'other', '']).optional(),
  state:  Yup.string().optional(),
  city:   Yup.string().optional(),
})

function FieldWrap({ label, name, children }) {
  return (
    <div>
      <label htmlFor={name} className="field-label">{label}</label>
      {children}
      <ErrorMessage name={name}>
        {msg => <p className="text-xs text-red-500 mt-1">{msg}</p>}
      </ErrorMessage>
    </div>
  )
}


const inp = 'w-full px-3.5 py-2.5 rounded-xl text-sm font-body text-heading bg-surface border border-border outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all duration-150 cursor-pointer appearance-none'

export default function AdminEditModal({ user, onClose }) {
  const dispatch = useDispatch()
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)

  const handleSubmit = async (values) => {
    const cleaned = Object.fromEntries(Object.entries(values).filter(([, v]) => v !== ''))
    const res = await dispatch(adminUpdateUser({ id: user._id, data: cleaned }))
    if (!res.error) onClose()
  }

  return (
    <Modal onClose={onClose}>
   
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-display font-bold text-lg text-heading">Edit User</h3>
          <p className="text-muted text-xs font-body mt-0.5">{user.email}</p>
        </div>
        <button onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-muted transition-colors cursor-pointer">
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border mb-5">
        <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-brand-200 flex-shrink-0">
          {user.profilePic
            ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
            : (
              <div className="w-full h-full flex items-center justify-center text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                {user.name?.[0]?.toUpperCase()}
              </div>
            )
          }
        </div>
        <div>
          <p className="text-sm font-semibold text-heading font-body">{user.name}</p>
          <p className="text-xs text-muted font-body">{user.email}</p>
        </div>
      </div>

      {error && <div className="mb-4"><BackendError error={error} /></div>}

      <Formik
        initialValues={{
          name:   user.name   || '',
          role:   user.role   || 'user',
          gender: user.gender || '',
          state:  user.state  || '',
          city:   user.city   || '',
        }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-4">

          <FieldWrap label="Full Name" name="name">
            <Field name="name" id="name" placeholder="Full name" className={inp} />
          </FieldWrap>

          <div className="grid grid-cols-2 gap-3">
            <FieldWrap label="Role" name="role">
              <Field as="select" name="role" id="role" className={inp}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </Field>
            </FieldWrap>

            <FieldWrap label="Gender" name="gender">
              <Field as="select" name="gender" id="gender" className={inp}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Field>
            </FieldWrap>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FieldWrap label="State" name="state">
              <Field name="state" id="state" placeholder="State" className={inp} />
            </FieldWrap>
            <FieldWrap label="City" name="city">
              <Field name="city" id="city" placeholder="City" className={inp} />
            </FieldWrap>
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium font-body text-body bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold font-body text-white transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
              {loading ? <><Spinner size={14} /> Saving...</> : 'Save Changes'}
            </button>
          </div>
        </Form>
      </Formik>
    </Modal>
  )
}