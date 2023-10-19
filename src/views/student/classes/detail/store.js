// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClass = createAsyncThunk('student/classes/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentClassesGet(payload)
  return response.data
})

export const getClassWithLesson = createAsyncThunk('student/classes/getWithLEsson', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentClassesGet(payload.classId, payload.lessonId)
  return response.data
})

export const addAnswerApi = createAsyncThunk('student/classes/addAnswer', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentClassAddAnswer(payload.classId, payload.exerciseId, payload.isMultipleAnswers, payload.answer)
  return response.data
})

export const studentClassSlice = createSlice({
  name: 'studentClass',
  initialState: {
    selectedSection: null,
    isLoading: false,
    class: null,
    myAnswers: {},
    error: null,
    total: 0,
    params: {},
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    setActiveCourseLessonSection(state, action) {
      state.selectedSection = action.payload
    },
    addAnswer(state, action) {
      if (!action.payload.isMultipleAnswers) {
        state.myAnswers[action.payload.exerciseId] = action.payload.answer
      } else {
        if (state.myAnswers[action.payload.exerciseId]) {
          state.myAnswers[action.payload.exerciseId].push(action.payload.answer)
        } else {
          state.myAnswers[action.payload.exerciseId] = [action.payload.answer]
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getClass.pending, (state) => {
      state.isLoading = true
      state.error = null
    })
    builder.addCase(getClass.fulfilled, (state, action) => {
      state.class = action.payload.data.class
      state.myAnswers = action.payload.data.answers
      state.error = !action.payload.data.canAccessToClass ? 'На жаль доступ до цього класу обмежений' : null

      if (state.class.courseLesson) {
        state.class.courseLesson.sections = state.class.courseLesson.sections.sort((a, b) => parseInt(a.position) - parseInt(b.position))

        if (!state.selectedSection) {
          state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
        } else {
          const isSectionExist = state.class.courseLesson.sections.length > 0 && state.class.courseLesson.sections.find(s => s.id === state.selectedSection) !== undefined

          if (!isSectionExist) {
            state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
          }
        }
      }
      
      state.isLoading = false
    })
    builder.addCase(getClass.rejected, (state, action) => {
      state.error = 'На жаль доступ до цього класу обмежений'
      state.isLoading = false
    })
    builder.addCase(getClassWithLesson.pending, (state) => {
      state.isLoading = true
      state.error = null
    })
    builder.addCase(getClassWithLesson.fulfilled, (state, action) => {
      state.class = action.payload.data.class
      state.myAnswers = action.payload.data.answers
      state.error = !action.payload.data.canAccessToClass ? 'На жаль доступ до цього класу обмежений' : null

      if (state.class.courseLesson) {
        state.class.courseLesson.sections = state.class.courseLesson.sections.sort((a, b) => parseInt(a.position) - parseInt(b.position))

        if (!state.selectedSection) {
          state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
        } else {
          const isSectionExist = state.class.courseLesson.sections.length > 0 && state.class.courseLesson.sections.find(s => s.id === state.selectedSection) !== undefined

          if (!isSectionExist) {
            state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
          }
        }
      }
      
      state.isLoading = false
    })
    builder.addCase(getClassWithLesson.rejected, (state, action) => {
      state.error = 'На жаль доступ до цього класу обмежений'
      state.isLoading = false
    })
  }
})

export const { changeParams, setActiveCourseLessonSection, addAnswer } = studentClassSlice.actions

export default studentClassSlice.reducer