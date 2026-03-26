import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteBlog } from '../../features/blog/blogSlice'
import { selectUser } from '../../features/auth/authSelectors'
import LikeButton from './LikeButton'
import CommentsSection from './CommentsSection'
import BlogFormModal from './BlogFormModal'
import { Modal } from '../../pages/DashboardPage'

export default function BlogCard({ blog }) {
  const dispatch = useDispatch()
  const user     = useSelector(selectUser)
  const [showComments, setShowComments] = useState(false)
  const [showEdit,     setShowEdit]     = useState(false)
  const [showDelete,   setShowDelete]   = useState(false)

  const isOwner = user?._id === blog.author?._id || user?._id === blog.author
  const isAdmin = user?.role === 'admin'
  const canEdit = isOwner || isAdmin

  const handleDelete = async () => {
    await dispatch(deleteBlog(blog._id))
    setShowDelete(false)
  }

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <>
      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200">

        {/* Cover image */}
        {blog.image && (
          <div className="w-full h-44 overflow-hidden">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        )}

        <div className="p-5">
          {/* Author row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden ring-1 ring-brand-200 flex-shrink-0">
                {blog.author?.profilePic
                  ? <img src={blog.author.profilePic} alt="" className="w-full h-full object-cover" />
                  : (
                    <div className="w-full h-full flex items-center justify-center text-white text-[10px] font-bold"
                      style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                      {blog.author?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                  )
                }
              </div>
              <div>
                <p className="text-xs font-semibold text-heading font-body capitalize">{blog.author?.name || 'Unknown'}</p>
                <p className="text-[10px] text-muted font-body">{formatDate(blog.createdAt)}</p>
              </div>
            </div>

            {/* Edit / Delete — only owner or admin */}
            {canEdit && (
              <div className="flex gap-1.5">
                <button
                  onClick={() => setShowEdit(true)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-brand-50 text-brand-500 border border-brand-200 hover:bg-brand-100 transition-colors cursor-pointer"
                  title="Edit"
                >
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                </button>
                <button
                  onClick={() => setShowDelete(true)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-50 text-red-400 border border-red-100 hover:bg-red-100 transition-colors cursor-pointer"
                  title="Delete"
                >
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-base text-heading mb-2 leading-snug line-clamp-2">
            {blog.title}
          </h3>

          {/* Content preview */}
          <p className="text-sm text-body font-body leading-relaxed line-clamp-3 mb-4">
            {blog.content}
          </p>

          {/* Actions row */}
          <div className="flex items-center gap-2 pt-3 border-t border-border/60">
            {/* Like */}
            <LikeButton blogId={blog._id} />

            {/* Comment toggle */}
            <button
              onClick={() => setShowComments(v => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium font-body text-muted bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-all duration-150 cursor-pointer"
            >
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
              </svg>
              {showComments ? 'Hide' : 'Comments'}
            </button>
          </div>

          {/* Comments section */}
          {showComments && <CommentsSection blogId={blog._id} />}
        </div>
      </div>

      {/* Edit Modal */}
      {showEdit && <BlogFormModal blog={blog} onClose={() => setShowEdit(false)} />}

      {/* Delete Confirm Modal */}
      {showDelete && (
        <Modal onClose={() => setShowDelete(false)}>
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-red-50 border border-red-100">
              <svg className="text-red-500" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-heading mb-2">Delete Blog?</h3>
            <p className="text-muted text-sm font-body mb-6">This will permanently delete the blog and all its comments.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDelete(false)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium font-body text-body bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer">
                Cancel
              </button>
              <button onClick={handleDelete}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold font-body text-white bg-red-500 hover:bg-red-600 transition-colors cursor-pointer">
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}