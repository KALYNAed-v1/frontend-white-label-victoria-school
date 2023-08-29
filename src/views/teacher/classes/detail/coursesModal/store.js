// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClassCourses = createAsyncThunk('teacher/classes/courses', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassCoursesList(payload, getState().teacherClassCourses.params)
  return response.data
})

export const teacherClassesSlice = createSlice({
  name: 'teacherClassCourses',
  initialState: {
    selectedCourse: null,
    isModalOpened: false,
    isLoading: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1,
      q: ''
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    openModal(state, action) {
      state.isModalOpened = true
    },
    closeModal(state, action) {
      state.isModalOpened = false
      state.selectedCourse = null
    },
    setSelectedCourse(state, action) {
      state.selectedCourse = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getClassCourses.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getClassCourses.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams, openModal, closeModal, setSelectedCourse } = teacherClassesSlice.actions

export default teacherClassesSlice.reducer