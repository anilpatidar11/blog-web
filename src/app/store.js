import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import userReducer from '../features/user/userSlice'
import blogReducer from '../features/blog/blogSlice'

export const store = configureStore({
  reducer: {
    auth:  authReducer,
    users: userReducer,
    blog:  blogReducer,   
  },
  devTools: import.meta.env.DEV,
})