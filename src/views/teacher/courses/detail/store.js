// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getCourse = createAsyncThunk('teacher/courses/getCourse', async id => {
  const response = await useApi.teacherGetCourse(id)
  return response.data.data
})

export const updateCourse = createAsyncThunk('teacher/courses/updateCourse', async (payload, { dispatch }) => {
  const response = await useApi.teacherUpdateCourse(payload.courseId, payload.params)
  await dispatch(getCourse(payload.courseId))
  return response.data.data
})

export const createCourseSection = createAsyncThunk('teacher/courses/sections/createSection', async (payload, { dispatch }) => {
  const response = await useApi.teacherCreateCourseSection(payload.courseId, payload.params)
  await dispatch(getCourse(payload.courseId))
  return response.data.data
})

export const updateCourseSection = createAsyncThunk('teacher/courses/sections/updateSection', async (payload, { dispatch }) => {
  const response = await useApi.teacherUpdateCourseSection(payload.courseId, payload.courseSectionId, payload.params)
  await dispatch(getCourse(payload.courseId))
  payload.closeModal()
  return response.data.data
})

export const deleteCourseSection = createAsyncThunk('teacher/courses/sections/deleteSection', async ({ courseId, courseSectionId}, { dispatch }) => {
  await useApi.teacherDeleteCourseSection(courseId, courseSectionId)
  await dispatch(getCourse(courseId))

  return id
})

export const createCourseLesson = createAsyncThunk('teacher/courses/lessons/createLesson', async ({ courseId, params }, { dispatch }) => {
  const response = await useApi.teacherCreateCourseLesson(courseId, params)
  await dispatch(getCourse(courseId))
  return response.data.data
})

export const deleteCourseLesson = createAsyncThunk('teacher/courses/lessons/deleteLesson', async ({ courseId, courseLessonId}, { dispatch }) => {
  await useApi.teacherDeleteCourseLesson(courseId, courseLessonId)
  await dispatch(getCourse(courseId))

  return id
})

export const appUsersSlice = createSlice({
  name: 'teacherCoursesDetail',
  initialState: {
    selectedCourse: null
  },
  reducers: {},
  extraReducers: {
    [getCourse.fulfilled]: (state, action) => {
      state.selectedCourse = action.payload.course
    }
  }
})

export default appUsersSlice.reducer
