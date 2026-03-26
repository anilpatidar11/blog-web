import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import authService from '../../services/authService'
import toast from 'react-hot-toast'

const persistedToken = localStorage.getItem('authToken')
const persistedUser  = (() => {
  try { return JSON.parse(localStorage.getItem('authUser')) } catch { return null }
})()

const initialState = {
  user:    persistedUser || null,
  token:   persistedToken || null,
  loading: false,
  error:   null,
  success: null,
}



export const registerUser = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await authService.register(data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Registration failed' })
  }
})

export const loginUser = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await authService.login(data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Login failed' })
  }
})

export const verifyEmail = createAsyncThunk('auth/verifyEmail', async (token, { rejectWithValue }) => {
  try {
    const res = await authService.verifyEmail(token)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Verification failed' })
  }
})

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (email, { rejectWithValue }) => {
  try {
    const res = await authService.forgotPassword(email)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Request failed' })
  }
})

export const resetPassword = createAsyncThunk('auth/resetPassword', async ({ token, password }, { rejectWithValue }) => {
  try {
    const res = await authService.resetPassword(token, password)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Reset failed' })
  }
})


export const updateProfile = createAsyncThunk('auth/updateProfile', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await authService.updateProfile(id, data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Update failed' })
  }
})

export const uploadProfilePic = createAsyncThunk('auth/uploadProfilePic', async (formData, { rejectWithValue }) => {
  try {
    const res = await authService.uploadProfilePic(formData)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Upload failed' })
  }
})


export const getAllUsers = createAsyncThunk('auth/getAllUsers', async (_, { rejectWithValue }) => {
  try {
    const res = await authService.getAllUsers()
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch users' })
  }
})

export const getUserById = createAsyncThunk('auth/getUserById', async (id, { rejectWithValue }) => {
  try {
    const res = await authService.getUserById(id)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Failed to fetch user' })
  }
})

export const adminUpdateUser = createAsyncThunk('auth/adminUpdateUser', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await authService.adminUpdateUser(id, data)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Update failed' })
  }
})

export const deleteUser = createAsyncThunk('auth/deleteUser', async (id, { rejectWithValue }) => {
  try {
    await authService.deleteUser(id)
    return id
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: 'Delete failed' })
  }
})


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user    = null
      state.token   = null
      state.error   = null
      state.success = null
      state.users   = []
      localStorage.removeItem('authToken')
      localStorage.removeItem('authUser')
      toast.success('Logged out successfully')
    },
    clearError(state)   { state.error   = null },
    clearSuccess(state) { state.success = null },
  },
  extraReducers: (builder) => {
    const pending  = (state) => { state.loading = true;  state.error = null }
    const rejected = (state, action) => { state.loading = false; state.error = action.payload }

   
    builder
      .addCase(registerUser.pending,  pending)
      .addCase(registerUser.rejected, rejected)
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.message
      })


    builder
      .addCase(loginUser.pending,  pending)
      .addCase(loginUser.rejected, rejected)
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.token   = action.payload.token
        state.user    = action.payload.data.user
        localStorage.setItem('authToken', action.payload.token)
        localStorage.setItem('authUser',  JSON.stringify(action.payload.data.user))
      })

  
    builder
      .addCase(verifyEmail.pending,  pending)
      .addCase(verifyEmail.rejected, rejected)
      .addCase(verifyEmail.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.message
      })

    builder
      .addCase(forgotPassword.pending,  pending)
      .addCase(forgotPassword.rejected, rejected)
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.message
      })

   
    builder
      .addCase(resetPassword.pending,  pending)
      .addCase(resetPassword.rejected, rejected)
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false
        state.success = action.payload.message
      })

   
    builder
      .addCase(updateProfile.pending,  pending)
      .addCase(updateProfile.rejected, rejected)
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false
        state.user    = action.payload.data.user
        localStorage.setItem('authUser', JSON.stringify(action.payload.data.user))
        toast.success('Profile updated successfully')
      })


    builder
      .addCase(uploadProfilePic.pending,  pending)
      .addCase(uploadProfilePic.rejected, rejected)
      .addCase(uploadProfilePic.fulfilled, (state, action) => {
        state.loading = false
        state.user    = action.payload.data.user
        localStorage.setItem('authUser', JSON.stringify(action.payload.data.user))
        toast.success('Profile picture updated')
      })


    builder
      .addCase(getAllUsers.pending,  pending)
      .addCase(getAllUsers.rejected, rejected)
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users   = action.payload.data.users
      })


    builder
      .addCase(getUserById.pending,  pending)
      .addCase(getUserById.rejected, rejected)
      .addCase(getUserById.fulfilled, (state, action) => {
        state.loading     = false
        state.selectedUser = action.payload.data.user
      })

  
    builder
      .addCase(adminUpdateUser.pending,  pending)
      .addCase(adminUpdateUser.rejected, rejected)
      .addCase(adminUpdateUser.fulfilled, (state, action) => {
        state.loading = false
        const updated = action.payload.data.user
        state.users   = (state.users || []).map(u => u._id === updated._id ? updated : u)
        toast.success('User updated successfully')
      })

    builder
      .addCase(deleteUser.pending,  pending)
      .addCase(deleteUser.rejected, rejected)
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false
        state.users   = (state.users || []).filter(u => u._id !== action.payload)
        toast.success('User deleted successfully')
      })
  },
})

export const { logout, clearError, clearSuccess } = authSlice.actions
export default authSlice.reducer