// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getSchoolAdminLessonsGroupsDetailClassesSchedule = createAsyncThunk('schoolAdmin/lessons/groups/detail/schedule-group', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminLessonsGroupsDetailClassesScheduleGet(
    payload.groupId,
    getState().schoolAdminLessonsGroupsDetailClassesSchedule.params
  )
  return response.data
})

export const schoolAdminLessonsGroupsDetailClassesScheduleSlice = createSlice({
  name: 'schoolAdminLessonsGroupsDetailClassesSchedule',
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
    builder.addCase(getSchoolAdminLessonsGroupsDetailClassesSchedule.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getSchoolAdminLessonsGroupsDetailClassesSchedule.fulfilled, (state, action) => {
      state.data = action.payload.data.lessons
      // state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminLessonsGroupsDetailClassesScheduleSlice.actions

export default schoolAdminLessonsGroupsDetailClassesScheduleSlice.reducer