// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getCourse = createAsyncThunk('teacher/courses/getCourse', async id => {
  const response = await useApi.teacherGetCourse(id)
  return response.data.data
})

export const appUsersSlice = createSlice({
  name: 'teacherCoursesDetail',
  initialState: {
    selectedCourse: null,
    selectedCourseId: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCourse.fulfilled, (state, action) => {
      state.selectedCourse = action.payload.course
      state.selectedCourseId = action.payload.course.id
    })
  }
})

export default appUsersSlice.reducer
