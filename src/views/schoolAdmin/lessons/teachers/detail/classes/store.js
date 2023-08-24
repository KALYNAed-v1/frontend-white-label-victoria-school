// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getLessonsTeacherDetailClasses = createAsyncThunk('schoolAdmin/lessons/teacher/detail/classes', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminLessonsTeachersClassesList(payload, getState().schoolAdminLessonsTeacherDetailClasses.params)
  return response.data
})

export const schoolAdminLessonsTeacherDetailClassesSlice = createSlice({
  name: 'schoolAdminLessonsTeacherDetailClasses',
  initialState: {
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
  },
  extraReducers: (builder) => {
    builder.addCase(getLessonsTeacherDetailClasses.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getLessonsTeacherDetailClasses.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminLessonsTeacherDetailClassesSlice.actions

export default schoolAdminLessonsTeacherDetailClassesSlice.reducer