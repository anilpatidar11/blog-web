import Navbar from './Navbar'

export default function AppLayout({ children }) {
  return (
    <div className="min-h-dvh bg-surface">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8">
        {children}
      </main>
    </div>
  )
}