// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getLessonsTeachers = createAsyncThunk('schoolAdmin/lessons/teachers/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminLessonsTeachersList(getState().schoolAdminLessonsTeachers.params)
  return response.data
})

export const schoolAdminLessonsTeachersSlice = createSlice({
  name: 'schoolAdminLessonsTeachers',
  initialState: {
    isLoading: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1,
      q: '',
      filterByExpired: false
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getLessonsTeachers.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getLessonsTeachers.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminLessonsTeachersSlice.actions

export default schoolAdminLessonsTeachersSlice.reducer