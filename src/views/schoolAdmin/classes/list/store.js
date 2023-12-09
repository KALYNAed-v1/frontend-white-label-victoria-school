// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClasses = createAsyncThunk('schoolAdmin/classes', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassesList(payload, getState().schoolAdminClasses.params)
  return response.data
})

export const schoolAdminClassesSlice = createSlice({
  name: 'schoolAdminClasses',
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
    builder.addCase(getClasses.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getClasses.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminClassesSlice.actions

export default schoolAdminClassesSlice.reducer