import { createSelector } from '@reduxjs/toolkit'

export const selectAllBlogs      = (state) => state.blog.blogs
export const selectCurrentBlog   = (state) => state.blog.currentBlog
export const selectBlogLoading   = (state) => state.blog.loading
export const selectBlogActionLoading = (state) => state.blog.actionLoading
export const selectBlogError     = (state) => state.blog.error
export const selectBlogComments  = (state) => state.blog.comments
export const selectBlogLikes     = (state) => state.blog.likes


export const selectCommentsForBlog = (blogId) =>
  createSelector(selectBlogComments, (comments) => comments[blogId] || [])


export const selectLikeForBlog = (blogId) =>
  createSelector(selectBlogLikes, (likes) => likes[blogId] || { liked: false, likeCount: 0 })

export const selectMyBlogs = (userId) =>
  createSelector(selectAllBlogs, (blogs) =>
    blogs.filter(b => b.author?._id === userId || b.author === userId)
  )