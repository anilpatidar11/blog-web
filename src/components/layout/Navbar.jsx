import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../features/auth/authSlice'
import { selectUser, selectIsAdmin } from '../../features/auth/authSelectors'
import BlogFormModal from '../blog/BlogFormModal'

export default function Navbar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const user     = useSelector(selectUser)
  const isAdmin  = useSelector(selectIsAdmin)
  const [showCreate,  setShowCreate]  = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login', { replace: true })
    setMenuOpen(false)
  }

  const navLinks = isAdmin
    ? [
        { to: '/dashboard',  label: 'Users',     icon: <GridIcon /> },
        { to: '/all-blogs',  label: 'All Blogs', icon: <BlogIcon /> },
      ]
    : [
        { to: '/dashboard',  label: 'Dashboard', icon: <GridIcon /> },
        { to: '/all-blogs',  label: 'All Blogs', icon: <BlogIcon /> },
        { to: '/my-blogs',   label: 'My Blogs',  icon: <PenIcon /> },
        { to: '/profile',    label: 'Profile',   icon: <UserIcon /> },
      ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-border shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-[60px]">

            {/* Brand */}
            <Link to="/dashboard" className="flex items-center gap-2 no-underline" onClick={() => setMenuOpen(false)}>
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shadow-md flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <span className="font-display font-bold text-sm sm:text-base text-heading tracking-tight">BlogApp</span>
              {isAdmin && (
                <span className="text-[9px] sm:text-[10px] font-mono font-semibold px-1.5 sm:px-2 py-0.5 rounded-full bg-brand-100 text-brand-600 border border-brand-200 tracking-wider">
                  ADMIN
                </span>
              )}
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ to, label, icon }) => (
                <Link key={to} to={to}
                  className={[
                    'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium font-body no-underline transition-all duration-150',
                    isActive(to)
                      ? 'bg-brand-100 text-brand-600 border border-brand-200'
                      : 'text-muted hover:text-heading hover:bg-slate-100',
                  ].join(' ')}
                >
                  <span className={isActive(to) ? 'text-brand-500' : 'text-muted'}>{icon}</span>
                  {label}
                </Link>
              ))}
              {!isAdmin && (
                <button onClick={() => setShowCreate(true)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold font-body text-white ml-1 transition-all cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Create Blog
                </button>
              )}
            </div>

            {/* Desktop right */}
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-brand-200 flex-shrink-0">
                  {user?.profilePic
                    ? <img src={user.profilePic} alt="avatar" className="w-full h-full object-cover" />
                    : (
                      <div className="w-full h-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                        {user?.name?.[0]?.toUpperCase() || 'U'}
                      </div>
                    )}
                </div>
                <span className="text-sm font-medium text-body max-w-[100px] truncate">{user?.name}</span>
              </div>
              <button onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium font-body text-red-500 bg-red-50 border border-red-100 hover:bg-red-100 transition-all cursor-pointer">
                <LogoutIcon />
                Logout
              </button>
            </div>

            {/* Mobile right — avatar + hamburger */}
            <div className="flex md:hidden items-center gap-2">
              {!isAdmin && (
                <button onClick={() => setShowCreate(true)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-white cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              )}
              <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-brand-200 flex-shrink-0">
                {user?.profilePic
                  ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
                  : (
                    <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                      {user?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )}
              </div>
              <button onClick={() => setMenuOpen(v => !v)}
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-muted hover:bg-slate-200 transition-colors cursor-pointer">
                {menuOpen
                  ? <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                  : <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
                }
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-white/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(({ to, label, icon }) => (
                <Link key={to} to={to}
                  onClick={() => setMenuOpen(false)}
                  className={[
                    'flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium font-body no-underline transition-all',
                    isActive(to)
                      ? 'bg-brand-100 text-brand-600'
                      : 'text-body hover:bg-slate-50',
                  ].join(' ')}
                >
                  <span className={isActive(to) ? 'text-brand-500' : 'text-muted'}>{icon}</span>
                  {label}
                </Link>
              ))}
            </div>
            {/* Mobile user info + logout */}
            <div className="px-4 pb-4 pt-2 border-t border-border">
              <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-surface mb-2">
                <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-brand-200 flex-shrink-0">
                  {user?.profilePic
                    ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
                    : (
                      <div className="w-full h-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                        {user?.name?.[0]?.toUpperCase()}
                      </div>
                    )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-heading truncate">{user?.name}</p>
                  <p className="text-xs text-muted truncate">{user?.email}</p>
                </div>
              </div>
              <button onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium text-red-500 bg-red-50 border border-red-100 cursor-pointer">
                <LogoutIcon />
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>

      {showCreate && <BlogFormModal onClose={() => setShowCreate(false)} />}
    </>
  )
}

function GridIcon() {
  return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25zM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25z" /></svg>
}
function BlogIcon() {
  return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3z" /></svg>
}
function PenIcon() {
  return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
}
function UserIcon() {
  return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
}
function LogoutIcon() {
  return <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" /></svg>
}