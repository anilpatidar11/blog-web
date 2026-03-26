import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllBlogs, fetchLikes } from '../features/blog/blogSlice'
import { selectMyBlogs, selectBlogLoading, selectBlogError } from '../features/blog/blogSelectors'
import { selectUser } from '../features/auth/authSelectors'
import AppLayout from '../components/layout/AppLayout'
import BlogCard from '../components/blog/BlogCard'
import BlogFormModal from '../components/blog/BlogFormModal'
import Spinner from '../components/ui/Spinner'

export default function MyBlogsPage() {
  const dispatch = useDispatch()
  const user     = useSelector(selectUser)
  const myBlogs  = useSelector(selectMyBlogs(user?._id))
  const loading  = useSelector(selectBlogLoading)
  const error    = useSelector(selectBlogError)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    const load = async () => {
      const res = await dispatch(getAllBlogs())
      if (res.payload) {
        res.payload.forEach(blog => dispatch(fetchLikes(blog._id)))
      }
    }
    load()
  }, [dispatch])

  return (
    <AppLayout>
      <div className="animate-fade-up">

        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-heading tracking-tight mb-1">
              My Blogs
            </h1>
            <p className="text-muted text-sm font-body">
              {myBlogs.length} {myBlogs.length === 1 ? 'post' : 'posts'} by you
            </p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold font-body text-white transition-all cursor-pointer shadow-sm hover:shadow-md"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}
          >
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Blog
          </button>
        </div>

        {/* Error */}
        {error && <div className="alert-error mb-5">{error.message}</div>}

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Spinner size={32} />
          </div>
        ) : myBlogs.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-surface border border-border">
              <svg className="text-muted" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
              </svg>
            </div>
            <p className="font-display font-semibold text-heading mb-1">You haven't written anything yet</p>
            <p className="text-muted text-sm font-body mb-4">Start sharing your thoughts with the community!</p>
            <button onClick={() => setShowCreate(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold font-body text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
              Write First Blog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {myBlogs.map(blog => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </div>

      {showCreate && <BlogFormModal onClose={() => setShowCreate(false)} />}
    </AppLayout>
  )
}