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
      state.isLoading = false
    })
  }
})

export const { changeParams, setActiveCourseLessonSection } = studentClassSlice.actions

export default studentClassSlice.reducer