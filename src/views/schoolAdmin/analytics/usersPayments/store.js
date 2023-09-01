// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAnalyticsUsersPayments = createAsyncThunk('schoolAdmin/analytics/usersPayments', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAnalytics(getState().schoolAdminAnalyticsUsersPayments.params)
  return response.data
})

export const schoolAdminAnalyticsUsersPaymentsSlice = createSlice({
  name: 'schoolAdminAnalyticsUsersPayments',
  initialState: {
    isLoading: false,
    data: null,
    params: {
      period: 'this-week', // [this-week, previous-week, this-month, previous-month, 6-months, 1 - year],
      type: 'users-payments'
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAnalyticsUsersPayments.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAnalyticsUsersPayments.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminAnalyticsUsersPaymentsSlice.actions

export default schoolAdminAnalyticsUsersPaymentsSlice.reducer