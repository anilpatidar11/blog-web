import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addComment, deleteComment, fetchComments } from '../../features/blog/blogSlice'
import { selectCommentsForBlog } from '../../features/blog/blogSelectors'
import { selectUser } from '../../features/auth/authSelectors'
import Spinner from '../ui/Spinner'

export default function CommentsSection({ blogId }) {
  const dispatch  = useDispatch()
  const user      = useSelector(selectUser)
  const comments  = useSelector(selectCommentsForBlog(blogId))
  const [text, setText]       = useState('')
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(false)

  useEffect(() => {
    const load = async () => {
      setFetching(true)
      await dispatch(fetchComments(blogId))
      setFetching(false)
    }
    load()
  }, [blogId, dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setLoading(true)
    await dispatch(addComment({ blogId, text: text.trim() }))
    setText('')
    setLoading(false)
  }

  const handleDelete = (commentId) => {
    dispatch(deleteComment({ blogId, commentId }))
  }

  return (
    <div className="mt-5 pt-5 border-t border-border">
      <h4 className="text-xs font-mono uppercase tracking-widest text-muted mb-4">
        Comments ({comments.length})
      </h4>

   
      <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
   
        <div className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden ring-1 ring-brand-200">
          {user?.profilePic
            ? <img src={user.profilePic} alt="" className="w-full h-full object-cover" />
            : (
              <div className="w-full h-full flex items-center justify-center text-white text-[10px] font-bold"
                style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
            )
          }
        </div>
        <div className="flex-1 flex gap-2">
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="Write a comment..."
            className="input flex-1 py-2 text-sm"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={loading || !text.trim()}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold font-body text-white transition-all cursor-pointer disabled:opacity-40 flex items-center gap-1.5"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}
          >
            {loading ? <Spinner size={12} /> : (
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12zm0 0h7.5" />
              </svg>
            )}
          </button>
        </div>
      </form>


      {fetching ? (
        <div className="flex justify-center py-4"><Spinner size={20} /></div>
      ) : comments.length === 0 ? (
        <p className="text-center text-xs text-muted font-body py-4">
          No comments yet. Be the first to comment!
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map(comment => (
            <div key={comment._id} className="flex gap-2.5 group">
          
              <div className="w-7 h-7 rounded-full flex-shrink-0 overflow-hidden ring-1 ring-border">
                {comment.user?.profilePic
                  ? <img src={comment.user.profilePic} alt="" className="w-full h-full object-cover" />
                  : (
                    <div className="w-full h-full flex items-center justify-center text-white text-[10px] font-bold bg-slate-400">
                      {comment.userName?.[0]?.toUpperCase()}
                    </div>
                  )
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="bg-surface rounded-xl px-3 py-2 border border-border">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-heading font-body capitalize">
                      {comment.userName}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-muted font-body">
                        {new Date(comment.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
               
                      {(user?._id === comment.user?._id || user?.role === 'admin') && (
                        <button
                          onClick={() => handleDelete(comment._id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity w-5 h-5 flex items-center justify-center rounded text-red-400 hover:bg-red-50 cursor-pointer"
                        >
                          <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-body font-body leading-relaxed">{comment.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}