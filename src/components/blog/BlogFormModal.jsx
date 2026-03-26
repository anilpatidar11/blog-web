import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { createBlog, updateBlog } from '../../features/blog/blogSlice'
import { selectBlogActionLoading, selectBlogError } from '../../features/blog/blogSelectors'
import { Modal } from '../../pages/DashboardPage'
import Spinner from '../ui/Spinner'

const schema = Yup.object({
  title:   Yup.string().min(3, 'Min 3 chars').max(150).required('Title is required'),
  content: Yup.string().min(10, 'Min 10 chars').required('Content is required'),
})

const inp = 'w-full px-3.5 py-2.5 rounded-xl text-sm font-body text-heading bg-surface border border-border outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all duration-150'

export default function BlogFormModal({ blog = null, onClose }) {
  const dispatch  = useDispatch()
  const loading   = useSelector(selectBlogActionLoading)
  const error     = useSelector(selectBlogError)
  const fileRef   = useRef(null)
  const [imagePreview, setImagePreview] = useState(blog?.image || null)
  const [imageFile, setImageFile]       = useState(null)
  const isEdit = Boolean(blog)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (values) => {
    const fd = new FormData()
    fd.append('title', values.title)
    fd.append('content', values.content)
    if (imageFile) fd.append('image', imageFile)

    let res
    if (isEdit) {
      res = await dispatch(updateBlog({ id: blog._id, formData: fd }))
    } else {
      res = await dispatch(createBlog(fd))
    }
    if (!res.error) onClose()
  }

  return (
    <Modal onClose={onClose}>

      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-display font-bold text-lg text-heading">
            {isEdit ? 'Edit Blog' : 'Create New Blog'}
          </h3>
          <p className="text-muted text-xs font-body mt-0.5">
            {isEdit ? 'Update your blog post' : 'Share your thoughts with the world'}
          </p>
        </div>
        <button onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 text-muted transition-colors cursor-pointer">
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>


      {error && (
        <div className="alert-error mb-4 text-sm">{error.message}</div>
      )}

    
      <div
        onClick={() => fileRef.current?.click()}
        className="mb-4 relative w-full h-32 rounded-xl border-2 border-dashed border-border bg-surface cursor-pointer hover:border-brand-400 hover:bg-brand-50 transition-all duration-150 overflow-hidden flex items-center justify-center"
      >
        {imagePreview ? (
          <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <svg className="mx-auto mb-1.5 text-muted" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0z" />
            </svg>
            <p className="text-xs text-muted font-body">Click to add cover image <span className="text-muted/60">(optional)</span></p>
          </div>
        )}
        {imagePreview && (
          <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
            <p className="text-white text-xs font-body">Click to change image</p>
          </div>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      <Formik
        initialValues={{ title: blog?.title || '', content: blog?.content || '' }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-4">
          <div>
            <label className="field-label">Title</label>
            <Field name="title" placeholder="What's your blog about?" className={inp} />
            <ErrorMessage name="title">{msg => <p className="text-xs text-red-500 mt-1">{msg}</p>}</ErrorMessage>
          </div>

          <div>
            <label className="field-label">Content</label>
            <Field as="textarea" name="content" rows={5}
              placeholder="Write your blog content here..."
              className={`${inp} resize-none`} />
            <ErrorMessage name="content">{msg => <p className="text-xs text-red-500 mt-1">{msg}</p>}</ErrorMessage>
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium font-body text-body bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold font-body text-white transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4338ca)' }}>
              {loading ? <><Spinner size={14} />{isEdit ? 'Updating...' : 'Publishing...'}</> : (isEdit ? 'Update Blog' : 'Publish Blog')}
            </button>
          </div>
        </Form>
      </Formik>
    </Modal>
  )
}