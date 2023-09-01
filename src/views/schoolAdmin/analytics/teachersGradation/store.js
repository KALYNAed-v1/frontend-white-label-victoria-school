// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAnalyticsTeachersGradation = createAsyncThunk('schoolAdmin/analytics/teachersGradation/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAnalytics(getState().schoolAdminAnalyticsTeachersGradation.params)
  return response.data
})

export const schoolAdminAnalyticsTeachersGradationSlice = createSlice({
  name: 'schoolAdminAnalyticsTeachersGradation',
  initialState: {
    isLoading: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1,
      q: '',
      type: 'teachers-gradation'
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAnalyticsTeachersGradation.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAnalyticsTeachersGradation.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminAnalyticsTeachersGradationSlice.actions

export default schoolAdminAnalyticsTeachersGradationSlice.reducer