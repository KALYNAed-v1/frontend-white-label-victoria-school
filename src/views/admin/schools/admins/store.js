// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAdminSchoolsAdmins = createAsyncThunk('admin/schools/admins', async (payload, { dispatch, getState }) => {
  const response = await useApi.adminSchoolsAdmins(payload, getState().adminSchoolsAdmins.params)
  return response.data
})

export const adminSchoolsAdminsSlice = createSlice({
  name: 'adminSchoolsAdmins',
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
    builder.addCase(getAdminSchoolsAdmins.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAdminSchoolsAdmins.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = adminSchoolsAdminsSlice.actions

export default adminSchoolsAdminsSlice.reducer