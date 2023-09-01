// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAnalyticsRevenue = createAsyncThunk('schoolAdmin/analytics/revenue', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAnalytics(getState().schoolAdminAnalyticsRevenue.params)
  return response.data
})

export const schoolAdminAnalyticsRevenueSlice = createSlice({
  name: 'schoolAdminAnalyticsRevenue',
  initialState: {
    isLoading: false,
    data: null,
    params: {
      period: 'this-week', // [this-week, previous-week, this-month, previous-month, 6-months, 1 - year],
      type: 'revenue'
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAnalyticsRevenue.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAnalyticsRevenue.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminAnalyticsRevenueSlice.actions

export default schoolAdminAnalyticsRevenueSlice.reducer