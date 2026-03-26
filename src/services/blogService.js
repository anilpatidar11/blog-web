import api from '../config/api'

const blogService = {

  createBlog:  (formData) => api.post('/blogs', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  getAllBlogs:  ()         => api.get('/blogs'),
  getBlogById: (id)        => api.get(`/blogs/${id}`),
  updateBlog:  (id, formData) => api.put(`/blogs/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  deleteBlog:  (id)        => api.delete(`/blogs/${id}`),

  
  toggleLike:     (blogId) => api.post(`/blogs/${blogId}/likes`),
  getLikesByBlog: (blogId) => api.get(`/blogs/${blogId}/likes`),


  addComment:        (blogId, data)      => api.post(`/blogs/${blogId}/comments`, data),
  getCommentsByBlog: (blogId)            => api.get(`/blogs/${blogId}/comments`),
  deleteComment:     (blogId, commentId) => api.delete(`/blogs/${blogId}/comments/${commentId}`),
}

export default blogService