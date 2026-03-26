import { useDispatch, useSelector } from 'react-redux'
import { toggleLike } from '../../features/blog/blogSlice'
import { selectLikeForBlog } from '../../features/blog/blogSelectors'

export default function LikeButton({ blogId }) {
  const dispatch = useDispatch()
  const { liked, likeCount } = useSelector(selectLikeForBlog(blogId))

  const handleLike = (e) => {
    e.stopPropagation()
    dispatch(toggleLike(blogId))
  }

  return (
    <button
      onClick={handleLike}
      className={[
        'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium font-body transition-all duration-150 cursor-pointer border',
        liked
          ? 'bg-red-50 text-red-500 border-red-200 hover:bg-red-100'
          : 'bg-slate-50 text-muted border-slate-200 hover:bg-red-50 hover:text-red-400 hover:border-red-200',
      ].join(' ')}
    >
      <svg
        width="14" height="14" viewBox="0 0 24 24"
        fill={liked ? 'currentColor' : 'none'}
        stroke="currentColor" strokeWidth={liked ? 0 : 2}
        className="transition-all duration-150"
      >
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
      <span>{likeCount}</span>
    </button>
  )
}