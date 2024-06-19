// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAdminSchoolsTeachers = createAsyncThunk('schoolAdmin/lessons/groups/detail/students', async (payload, { dispatch, getState }) => {
  const response = await useApi.adminSchoolsTeachers(payload, getState().adminSchoolsTeachers.params)
  return response.data
})

export const adminSchoolsTeachersSlice = createSlice({
  name: 'adminSchoolsTeachers',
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
    builder.addCase(getAdminSchoolsTeachers.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAdminSchoolsTeachers.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = adminSchoolsTeachersSlice.actions

export default adminSchoolsTeachersSlice.reducer