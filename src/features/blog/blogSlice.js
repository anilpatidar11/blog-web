import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import blogService from '../../services/blogService'
import toast from 'react-hot-toast'

// ── Thunks ──────────────────────────────────────────────────────────────

export const createBlog = createAsyncThunk('blog/create', async (formData, { rejectWithValue }) => {
  try {
    const res = await blogService.createBlog(formData)
    return res.data.data.blog
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to create blog' })
  }
})

export const getAllBlogs = createAsyncThunk('blog/getAll', async (_, { rejectWithValue }) => {
  try {
    const res = await blogService.getAllBlogs()
    return res.data.data.blogs
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch blogs' })
  }
})

export const getBlogById = createAsyncThunk('blog/getById', async (id, { rejectWithValue }) => {
  try {
    const res = await blogService.getBlogById(id)
    return res.data.data.blog
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch blog' })
  }
})

export const updateBlog = createAsyncThunk('blog/update', async ({ id, formData }, { rejectWithValue }) => {
  try {
    const res = await blogService.updateBlog(id, formData)
    return res.data.data.blog
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to update blog' })
  }
})

export const deleteBlog = createAsyncThunk('blog/delete', async (id, { rejectWithValue }) => {
  try {
    await blogService.deleteBlog(id)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to delete blog' })
  }
})

export const toggleLike = createAsyncThunk('blog/toggleLike', async (blogId, { rejectWithValue }) => {
  try {
    const res = await blogService.toggleLike(blogId)
    return { blogId, ...res.data.data }
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to like blog' })
  }
})

export const fetchLikes = createAsyncThunk('blog/fetchLikes', async (blogId, { rejectWithValue }) => {
  try {
    const res = await blogService.getLikesByBlog(blogId)
    return { blogId, likeCount: res.data.data.likeCount }
  } catch (err) {
    return rejectWithValue(err.response?.data)
  }
})

export const addComment = createAsyncThunk('blog/addComment', async ({ blogId, text }, { rejectWithValue }) => {
  try {
    const res = await blogService.addComment(blogId, { text })
    return { blogId, comment: res.data.data.comment }
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to add comment' })
  }
})

export const fetchComments = createAsyncThunk('blog/fetchComments', async (blogId, { rejectWithValue }) => {
  try {
    const res = await blogService.getCommentsByBlog(blogId)
    return { blogId, comments: res.data.data.comments }
  } catch (err) {
    return rejectWithValue(err.response?.data)
  }
})

export const deleteComment = createAsyncThunk('blog/deleteComment', async ({ blogId, commentId }, { rejectWithValue }) => {
  try {
    await blogService.deleteComment(blogId, commentId)
    return { blogId, commentId }
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to delete comment' })
  }
})

// ── Slice ────────────────────────────────────────────────────────────────

const blogSlice = createSlice({
  name: 'blog',
  initialState: {
    blogs: [],           // all blogs list
    currentBlog: null,   // single blog view
    comments: {},        // { [blogId]: [...comments] }
    likes: {},           // { [blogId]: { likeCount, liked } }
    loading: false,
    actionLoading: false, // for create/update/delete
    error: null,
  },
  reducers: {
    clearBlogError(state) { state.error = null },
    clearCurrentBlog(state) { state.currentBlog = null },
  },
  extraReducers: (builder) => {

    // ── Create Blog
    builder
      .addCase(createBlog.pending,  (state) => { state.actionLoading = true; state.error = null })
      .addCase(createBlog.rejected, (state, action) => { state.actionLoading = false; state.error = action.payload })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.actionLoading = false
        state.blogs.unshift(action.payload)
        toast.success('Blog created successfully!')
      })

    // ── Get All Blogs
    builder
      .addCase(getAllBlogs.pending,  (state) => { state.loading = true; state.error = null })
      .addCase(getAllBlogs.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(getAllBlogs.fulfilled, (state, action) => {
        state.loading = false
        state.blogs = action.payload
      })

    // ── Get Blog By ID
    builder
      .addCase(getBlogById.pending,  (state) => { state.loading = true })
      .addCase(getBlogById.rejected, (state, action) => { state.loading = false; state.error = action.payload })
      .addCase(getBlogById.fulfilled, (state, action) => {
        state.loading = false
        state.currentBlog = action.payload
      })

    // ── Update Blog
    builder
      .addCase(updateBlog.pending,  (state) => { state.actionLoading = true; state.error = null })
      .addCase(updateBlog.rejected, (state, action) => { state.actionLoading = false; state.error = action.payload })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.actionLoading = false
        state.blogs = state.blogs.map(b => b._id === action.payload._id ? action.payload : b)
        if (state.currentBlog?._id === action.payload._id) state.currentBlog = action.payload
        toast.success('Blog updated successfully!')
      })

    builder
      .addCase(deleteBlog.pending,  (state) => { state.actionLoading = true })
      .addCase(deleteBlog.rejected, (state, action) => { state.actionLoading = false; state.error = action.payload })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.actionLoading = false
        state.blogs = state.blogs.filter(b => b._id !== action.payload)
        toast.success('Blog deleted successfully!')
      })


    builder
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { blogId, liked, likeCount } = action.payload
        state.likes[blogId] = { liked, likeCount }
      })

  
    builder
      .addCase(fetchLikes.fulfilled, (state, action) => {
        const { blogId, likeCount } = action.payload
        if (!state.likes[blogId]) state.likes[blogId] = { liked: false, likeCount }
        else state.likes[blogId].likeCount = likeCount
      })

    
    builder
      .addCase(addComment.fulfilled, (state, action) => {
        const { blogId, comment } = action.payload
        if (!state.comments[blogId]) state.comments[blogId] = []
        state.comments[blogId].unshift(comment)
        toast.success('Comment added!')
      })


    builder
      .addCase(fetchComments.fulfilled, (state, action) => {
        const { blogId, comments } = action.payload
        state.comments[blogId] = comments
      })


    builder
      .addCase(deleteComment.fulfilled, (state, action) => {
        const { blogId, commentId } = action.payload
        if (state.comments[blogId]) {
          state.comments[blogId] = state.comments[blogId].filter(c => c._id !== commentId)
        }
        toast.success('Comment deleted!')
      })
  },
})

export const { clearBlogError, clearCurrentBlog } = blogSlice.actions
export default blogSlice.reducer