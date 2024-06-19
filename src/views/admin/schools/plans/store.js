// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getAdminSchoolsPlans = createAsyncThunk('admin/schools/plans', async (payload, { dispatch, getState }) => {
  const response = await useApi.adminSchoolsPlans(payload, getState().adminSchoolsPlans.params)
  return response.data
})

export const adminSchoolsPlansSlice = createSlice({
  name: 'adminSchoolsPlans',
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
    builder.addCase(getAdminSchoolsPlans.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getAdminSchoolsPlans.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = adminSchoolsPlansSlice.actions

export default adminSchoolsPlansSlice.reducer