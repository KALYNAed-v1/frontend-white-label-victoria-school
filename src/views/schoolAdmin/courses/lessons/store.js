// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getCourseLesson = createAsyncThunk('schoolAdmin/courses/getLesson', async payload => {
  const response = await useApi.schoolAdminGetCourseLesson(payload.courseId, payload.lessonId)
  return response.data.data
})

export const deleteLessonSection = createAsyncThunk('schoolAdmin/courses/lessons/deleteSection', async (payload, { dispatch }) => {
  const response = await useApi.schoolAdminDeleteLessonSection(payload.courseId, payload.lessonId, payload.sectionId)

  await dispatch(getCourseLesson({
    courseId: payload.courseId,
    lessonId: payload.lessonId
  }))

  return response.data.data
})

export const createLessonExercise = createAsyncThunk('schoolAdmin/courses/lessons/createExercise', async (payload, { dispatch }) => {
  const response = await useApi.schoolAdminCreateLessonExercise(payload.courseId, payload.lessonId, payload.sectionId, payload.params)

  await dispatch(getCourseLesson({
    courseId: payload.courseId,
    lessonId: payload.lessonId
  }))

  return response.data.data
})

export const deleteLessonExercise = createAsyncThunk('schoolAdmin/courses/lessons/deleteExercise', async (payload, { dispatch }) => {
  const response = await useApi.schoolAdminDeleteLessonExercise(
    payload.courseId,
    payload.lessonId,
    payload.sectionId,
    payload.exerciseId
  )

  await dispatch(getCourseLesson({
    courseId: payload.courseId,
    lessonId: payload.lessonId
  }))

  return response.data.data
})

export const setActiveCourseLessonSection = createAsyncThunk('schoolAdmin/courses/setActiveSection', async sectionId => {
  return sectionId
})

export const adminSchoolCourseLessonSlice = createSlice({
  name: 'schoolAdminCoursesLessonDetail',
  initialState: {
    selectedLesson: null,
    selectedSection: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getCourseLesson.fulfilled, (state, action) => {
        state.selectedLesson = action.payload
        
        if (!state.selectedSection) {
          state.selectedSection = action.payload.lesson.sections.length > 0 ? action.payload.lesson.sections[0].id : null
        }
      })
      .addCase(setActiveCourseLessonSection.fulfilled, (state, action) => {
        state.selectedSection = action.payload
      })
  }
})

export default adminSchoolCourseLessonSlice.reducer