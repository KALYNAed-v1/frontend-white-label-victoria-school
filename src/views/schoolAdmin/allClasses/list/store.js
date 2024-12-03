// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClasses = createAsyncThunk('schoolAdmin/allClasses', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAllClassesList(payload, getState().schoolAdminAllClassesList.params)
  return response.data
})

export const schoolAdminAllClassesSlice = createSlice({
  name: 'schoolAdminAllClassesList',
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

export const { changeParams } = schoolAdminAllClassesSlice.actions

export default schoolAdminAllClassesSlice.reducer