import api from '../config/api'


const authService = {

  register:      (data)            => api.post('/users/register', data),
  login:         (data)            => api.post('/users/login', data),
  verifyEmail:   (token)           => api.get(`/users/verify-email?token=${token}`),
  forgotPassword:(email)           => api.post('/users/forgot-password', { email }),
  resetPassword: (token, password) => api.post(`/users/reset-password?token=${token}`, { password }),

 
  updateProfile: (id, data)        => api.put(`/users/${id}`, data),
  uploadProfilePic: (formData)     => api.post('/users/upload-profile-pic', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),


  getAllUsers:    ()                => api.get('/users'),
  getUserById:   (id)              => api.get(`/users/${id}`),
  adminUpdateUser: (id, data)      => api.put(`/users/${id}`, data),
  deleteUser:    (id)              => api.delete(`/users/${id}`),
}

export default authService