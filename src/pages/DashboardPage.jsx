import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllUsers, deleteUser } from '../features/auth/authSlice'
import {
  selectUser, selectIsAdmin, selectAllUsers, selectAuthLoading, selectAuthError,
} from '../features/auth/authSelectors'
import AppLayout from '../components/layout/AppLayout'
import AdminEditModal from '../components/ui/AdminEditModal'
import AdminViewModal from '../components/ui/AdminViewModal'
import Spinner from '../components/ui/Spinner'

export default function DashboardPage() {
  const dispatch = useDispatch()
  const user     = useSelector(selectUser)
  const isAdmin  = useSelector(selectIsAdmin)
  const users    = useSelector(selectAllUsers)
  const loading  = useSelector(selectAuthLoading)
  const error    = useSelector(selectAuthError)

  const [editUser,  setEditUser]  = useState(null)
  const [viewUser,  setViewUser]  = useState(null)
  const [deleteId,  setDeleteId]  = useState(null)
  const [search,    setSearch]    = useState('')

  useEffect(() => {
    if (isAdmin) dispatch(getAllUsers())
  }, [isAdmin, dispatch])

  const handleDelete = async () => {
    if (!deleteId) return
    await dispatch(deleteUser(deleteId))
    setDeleteId(null)
  }

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  // ── USER dashboard ──────────────────────────────────────────────────
  if (!isAdmin) {
    return (
      <AppLayout>
        <div className="animate-fade-up">
          <div className="bg-white rounded-2xl border border-border shadow-sm px-5 sm:px-8 py-7 sm:py-10 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden ring-2 ring-brand-200 flex-shrink-0">
              {user?.profilePic
                ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
                : (
                  <div className="w-full h-full flex items-center justify-center text-white text-2xl font-bold font-display"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                    {user?.name?.[0]?.toUpperCase()}
                  </div>
                )}
            </div>
            <div>
              <p className="text-muted text-sm font-body mb-1">Welcome back</p>
              <h1 className="font-display font-bold text-xl sm:text-2xl text-heading tracking-tight">{user?.name}</h1>
              <p className="text-muted text-sm font-body mt-1">{user?.email}</p>
            </div>
          </div>
        </div>
      </AppLayout>
    )
  }

  // ── ADMIN dashboard ──────────────────────────────────────────────────
  return (
    <AppLayout>
      <div className="animate-fade-up">

        <div className="mb-5 sm:mb-6">
          <h1 className="font-display font-bold text-xl sm:text-2xl text-heading tracking-tight mb-1">User Management</h1>
          <p className="text-muted text-sm font-body">{users.length} total users</p>
        </div>

        <div className="mb-4 sm:mb-5">
          <div className="relative w-full sm:max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="input pl-9 text-sm" />
          </div>
        </div>

        {error && <div className="alert-error mb-4">{error.message}</div>}

        {/* Table — horizontal scroll on mobile */}
        <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
          {loading && !users.length
            ? (
              <div className="flex items-center justify-center py-16"><Spinner size={30} /></div>
            )
            : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-border bg-surface">
                      {['#', 'User', 'Role', 'Status', 'Actions'].map(h => (
                        <th key={h} className="px-4 sm:px-5 py-3.5 text-left text-[10px] font-mono uppercase tracking-widest text-muted font-semibold whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((u, i) => (
                      <tr key={u._id} className="border-b border-border/60 hover:bg-surface/60 transition-colors">
                        <td className="px-4 sm:px-5 py-3.5 text-xs text-muted font-mono">{i + 1}</td>

                        <td className="px-4 sm:px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full overflow-hidden ring-1 ring-brand-200 flex-shrink-0">
                              {u.profilePic
                                ? <img src={u.profilePic} alt="" className="w-full h-full object-cover" />
                                : (
                                  <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold"
                                    style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                                    {u.name?.[0]?.toUpperCase()}
                                  </div>
                                )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-heading font-body truncate max-w-[120px] sm:max-w-none">{u.name}</p>
                              <p className="text-xs text-muted font-body truncate max-w-[120px] sm:max-w-none">{u.email}</p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 sm:px-5 py-3.5">
                          <span className={[
                            'text-[10px] font-mono font-semibold uppercase tracking-wider px-2 sm:px-2.5 py-1 rounded-full border whitespace-nowrap',
                            u.role === 'admin'
                              ? 'bg-brand-100 text-brand-600 border-brand-200'
                              : 'bg-slate-100 text-slate-500 border-slate-200',
                          ].join(' ')}>
                            {u.role}
                          </span>
                        </td>

                        <td className="px-4 sm:px-5 py-3.5">
                          <span className={[
                            'text-[10px] font-mono font-semibold uppercase tracking-wider px-2 sm:px-2.5 py-1 rounded-full border whitespace-nowrap',
                            u.isVerified
                              ? 'bg-green-50 text-green-600 border-green-200'
                              : 'bg-amber-50 text-amber-600 border-amber-200',
                          ].join(' ')}>
                            {u.isVerified ? 'Verified' : 'Pending'}
                          </span>
                        </td>

                        <td className="px-4 sm:px-5 py-3.5">
                          <div className="flex gap-1.5">
                            <ActionBtn variant="blue"   onClick={() => setViewUser(u)} title="View"><EyeIcon /></ActionBtn>
                            <ActionBtn variant="indigo" onClick={() => setEditUser(u)} title="Edit"><EditIcon /></ActionBtn>
                            <ActionBtn variant="red"    onClick={() => setDeleteId(u._id)} title="Delete"><TrashIcon /></ActionBtn>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-sm text-muted font-body">No users found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )
          }
        </div>

        {/* Delete modal */}
        {deleteId && (
          <Modal onClose={() => setDeleteId(null)}>
            <div className="text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-red-50 border border-red-100">
                <svg className="text-red-500" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 className="font-display font-bold text-lg text-heading mb-2">Delete User?</h3>
              <p className="text-muted text-sm font-body mb-5 sm:mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium font-body text-body bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer">
                  Cancel
                </button>
                <button onClick={handleDelete}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold font-body text-white bg-red-500 hover:bg-red-600 border border-red-600 transition-colors cursor-pointer">
                  Delete
                </button>
              </div>
            </div>
          </Modal>
        )}

        {editUser && <AdminEditModal user={editUser} onClose={() => setEditUser(null)} />}
        {viewUser && <AdminViewModal user={viewUser} onClose={() => setViewUser(null)} />}
      </div>
    </AppLayout>
  )
}

function ActionBtn({ variant, onClick, title, children }) {
  const styles = {
    blue:   'bg-sky-50 text-sky-500 border-sky-200 hover:bg-sky-100',
    indigo: 'bg-brand-50 text-brand-500 border-brand-200 hover:bg-brand-100',
    red:    'bg-red-50 text-red-500 border-red-100 hover:bg-red-100',
  }
  return (
    <button title={title} onClick={onClick}
      className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg border text-sm transition-colors cursor-pointer ${styles[variant]}`}>
      {children}
    </button>
  )
}

export function Modal({ children, onClose }) {
  return (
    <div onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/30 backdrop-blur-sm">
      <div onClick={e => e.stopPropagation()}
        className="bg-white rounded-t-3xl sm:rounded-2xl border border-border shadow-xl p-6 sm:p-7 w-full sm:max-w-md animate-fade-up mobile-safe-bottom">
        {children}
      </div>
    </div>
  )
}

function EyeIcon() {
  return <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" /></svg>
}
function EditIcon() {
  return <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931zm0 0L19.5 7.125" /></svg>
}
function TrashIcon() {
  return <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg>
}