import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllBlogs, fetchLikes } from '../features/blog/blogSlice'
import { selectAllBlogs, selectBlogLoading, selectBlogError } from '../features/blog/blogSelectors'
import AppLayout from '../components/layout/AppLayout'
import BlogCard from '../components/blog/BlogCard'
import BlogFormModal from '../components/blog/BlogFormModal'
import Spinner from '../components/ui/Spinner'

export default function AllBlogsPage() {
  const dispatch = useDispatch()
  const blogs    = useSelector(selectAllBlogs)
  const loading  = useSelector(selectBlogLoading)
  const error    = useSelector(selectBlogError)
  const [showCreate, setShowCreate] = useState(false)
  const [search,     setSearch]     = useState('')

  useEffect(() => {
    const load = async () => {
      const res = await dispatch(getAllBlogs())
      if (res.payload) res.payload.forEach(blog => dispatch(fetchLikes(blog._id)))
    }
    load()
  }, [dispatch])

  const filtered = blogs.filter(b =>
    b.title?.toLowerCase().includes(search.toLowerCase()) ||
    b.author?.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AppLayout>
      <div className="animate-fade-up">

        {/* Header */}
        <div className="flex items-start sm:items-center justify-between mb-5 sm:mb-6 gap-3">
          <div>
            <h1 className="font-display font-bold text-xl sm:text-2xl text-heading tracking-tight mb-1">All Blogs</h1>
            <p className="text-muted text-sm font-body">{blogs.length} posts from the community</p>
          </div>
          <button onClick={() => setShowCreate(true)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl text-sm font-semibold font-body text-white transition-all cursor-pointer shadow-sm"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="hidden xs:block">Create Blog</span>
            <span className="xs:hidden">New</span>
          </button>
        </div>

        {/* Search */}
        <div className="mb-5 sm:mb-6">
          <div className="relative w-full sm:max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
            </svg>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search blogs or authors..."
              className="input pl-9 text-sm" />
          </div>
        </div>

        {error && <div className="alert-error mb-5">{error.message}</div>}

        {loading ? (
          <div className="flex items-center justify-center py-20"><Spinner size={32} /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 sm:py-20">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-surface border border-border">
              <svg className="text-muted" width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3z" />
              </svg>
            </div>
            <p className="font-display font-semibold text-heading mb-1">No blogs yet</p>
            <p className="text-muted text-sm font-body mb-4">Be the first to share something!</p>
            <button onClick={() => setShowCreate(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold font-body text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
              Create First Blog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map(blog => <BlogCard key={blog._id} blog={blog} />)}
          </div>
        )}
      </div>

      {showCreate && <BlogFormModal onClose={() => setShowCreate(false)} />}
    </AppLayout>
  )
}