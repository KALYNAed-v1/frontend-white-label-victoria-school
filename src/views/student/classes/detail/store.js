// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClass = createAsyncThunk('student/classes/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentClassesGet(payload)
  return response.data
})

export const studentClassSlice = createSlice({
  name: 'studentClass',
  initialState: {
    selectedSection: null,
    isLoading: false,
    class: null,
    total: 0,
    params: {},
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    setActiveCourseLessonSection(state, action) {
      state.selectedSection = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getClass.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getClass.fulfilled, (state, action) => {
      state.class = action.payload.data.class
      
      state.class.courseLesson.sections = state.class.courseLesson.sections.sort((a, b) => parseInt(a.position) - parseInt(b.position))

      if (!state.selectedSection) {
        state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
      } else {
        const isSectionExist = state.class.courseLesson.sections.length > 0 && state.class.courseLesson.sections.find(s => s.id === state.selectedSection) !== undefined

        if (!isSectionExist) {
          state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
        }
      }

      state.isLoading = false
    })
  }
})

export const { changeParams, setActiveCourseLessonSection } = studentClassSlice.actions

export default studentClassSlice.reducer