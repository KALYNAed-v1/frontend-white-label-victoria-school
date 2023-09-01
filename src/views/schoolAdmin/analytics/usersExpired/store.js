// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAnalyticsUsersExpired = createAsyncThunk('schoolAdmin/analytics/usersExpired/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAnalytics(getState().schoolAdminAnalyticsUsersExpired.params)
  return response.data
})

export const schoolAdminAnalyticsUsersExpiredSlice = createSlice({
  name: 'schoolAdminAnalyticsUsersExpired',
  initialState: {
    isLoading: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1,
      q: '',
      type: 'users-expired'
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAnalyticsUsersExpired.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAnalyticsUsersExpired.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminAnalyticsUsersExpiredSlice.actions

export default schoolAdminAnalyticsUsersExpiredSlice.reducer