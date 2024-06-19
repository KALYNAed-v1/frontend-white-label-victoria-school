// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAdminSchoolsStudents = createAsyncThunk('admin/schools/students', async (payload, { dispatch, getState }) => {
  const response = await useApi.adminSchoolsStudents(payload, getState().adminSchoolsStudents.params)
  return response.data
})

export const adminSchoolsStudentsSlice = createSlice({
  name: 'adminSchoolsStudents',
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
    builder.addCase(getAdminSchoolsStudents.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAdminSchoolsStudents.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = adminSchoolsStudentsSlice.actions

export default adminSchoolsStudentsSlice.reducer