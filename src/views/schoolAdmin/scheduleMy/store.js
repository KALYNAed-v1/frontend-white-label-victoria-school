// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getSchoolAdminMySchedule = createAsyncThunk('schoolAdmin/scheduleMy', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminScheduleMyGet(getState().schoolAdminScheduleMy.params)
  return response.data
})

export const schoolAdminScheduleMySlice = createSlice({
  name: 'schoolAdminScheduleMy',
  initialState: {
    isLoading: false,
    data: [],
    total: 0,
    params: {},
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getSchoolAdminMySchedule.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getSchoolAdminMySchedule.fulfilled, (state, action) => {
      state.data = action.payload.data.lessons
      // state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminScheduleMySlice.actions

export default schoolAdminScheduleMySlice.reducer