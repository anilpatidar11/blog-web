import { createSelector } from '@reduxjs/toolkit'


export const selectUser        = (state) => state.auth.user
export const selectToken       = (state) => state.auth.token
export const selectIsAuth      = (state) => Boolean(state.auth.token)
export const selectAuthLoading = (state) => state.auth.loading
export const selectAuthError   = (state) => state.auth.error
export const selectAuthSuccess = (state) => state.auth.success
export const selectIsAdmin     = (state) => state.auth.user?.role === 'admin'


export const selectAllUsers = createSelector(
  (state) => state.auth.users,
  (users) => users || []
)

export const selectSelectedUser = createSelector(
  (state) => state.auth.selectedUser,
  (u) => u || null
)