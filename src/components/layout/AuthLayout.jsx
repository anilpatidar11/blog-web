export default function AuthLayout({ children }) {
  return (
    <div className="min-h-dvh flex items-center justify-center p-4 relative overflow-hidden bg-surface">


      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>

        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)', filter: 'blur(60px)' }} />

        <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(79,70,229,0.3) 0%, transparent 70%)', filter: 'blur(60px)' }} />
  
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] opacity-10"
          style={{ background: 'radial-gradient(ellipse, rgba(129,140,248,0.4) 0%, transparent 70%)', filter: 'blur(40px)' }} />

        <div className="absolute inset-0 opacity-[0.35]"
          style={{ backgroundImage: 'radial-gradient(rgba(99,102,241,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      </div>

   
      <div className="relative w-full max-w-[420px] animate-fade-up">

        
        <div className="flex items-center justify-center gap-3 mb-7">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)', boxShadow: '0 4px 16px rgba(99,102,241,0.35)' }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0zM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <span className="font-display font-bold text-lg text-heading tracking-tight">AuthApp</span>
        </div>

        <div className="card p-8">{children}</div>


        <div className="absolute -bottom-px left-1/4 right-1/4 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)' }} />
      </div>
    </div>
  )
}