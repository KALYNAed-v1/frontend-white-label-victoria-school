// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getStudentSchedule = createAsyncThunk('student/schedule', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentScheduleGet(getState().studentSchedule.params)
  return response.data
})

export const studentScheduleSlice = createSlice({
  name: 'studentSchedule',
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
    builder.addCase(getStudentSchedule.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getStudentSchedule.fulfilled, (state, action) => {
      state.data = action.payload.data.lessons
      // state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = studentScheduleSlice.actions

export default studentScheduleSlice.reducer