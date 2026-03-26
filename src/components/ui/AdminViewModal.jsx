import { Modal } from '../../pages/DashboardPage'

export default function AdminViewModal({ user, onClose }) {
  const fields = [
    { label: 'Full Name',     value: user.name },
    { label: 'Email',         value: user.email },
    { label: 'Role',          value: user.role },
    { label: 'Verified',      value: user.isVerified ? 'Yes ✓' : 'No ✗' },
    { label: 'Gender',        value: user.gender || '—' },
    { label: 'Date of Birth', value: user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—' },
    { label: 'State',         value: user.state || '—' },
    { label: 'City',          value: user.city  || '—' },
    { label: 'Joined',        value: user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '—' },
  ]

  return (
    <Modal onClose={onClose}>
    
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-bold text-lg text-heading">User Details</h3>
        <button onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-muted transition-colors cursor-pointer">
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>


      <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-brand-50 to-slate-50 border border-brand-100 mb-5">
        <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-brand-200 flex-shrink-0">
          {user.profilePic
            ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
            : (
              <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold font-display"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                {user.name?.[0]?.toUpperCase()}
              </div>
            )
          }
        </div>
        <div className="min-w-0">
          <p className="font-display font-bold text-base text-heading truncate">{user.name}</p>
          <p className="text-muted text-sm font-body truncate">{user.email}</p>
          <div className="flex gap-2 mt-1.5">
            <span className={[
              'text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border',
              user.role === 'admin' ? 'bg-brand-100 text-brand-600 border-brand-200' : 'bg-slate-100 text-slate-500 border-slate-200',
            ].join(' ')}>{user.role}</span>
            <span className={[
              'text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border',
              user.isVerified ? 'bg-green-50 text-green-600 border-green-200' : 'bg-amber-50 text-amber-600 border-amber-200',
            ].join(' ')}>{user.isVerified ? 'Verified' : 'Pending'}</span>
          </div>
        </div>
      </div>

  
      <div className="grid grid-cols-2 gap-2.5">
        {fields.map(({ label, value }) => (
          <div key={label} className="p-3 rounded-xl bg-surface border border-border">
            <p className="text-[9px] font-mono uppercase tracking-widest text-muted mb-1">{label}</p>
            <p className="text-sm font-medium text-heading font-body capitalize truncate">{value}</p>
          </div>
        ))}
      </div>

      <button onClick={onClose}
        className="w-full mt-5 py-2.5 rounded-xl text-sm font-medium font-body text-body bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer">
        Close
      </button>
    </Modal>
  )
}