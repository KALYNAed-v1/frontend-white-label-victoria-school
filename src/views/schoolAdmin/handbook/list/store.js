// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'
import toast from 'react-hot-toast'

export const getHandbookList = createAsyncThunk('schoolAdmin/handbook/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminHandbookList(getState().schoolAdminHandbookList.params)
  return response.data
})

export const schoolAdminHandbookSlice = createSlice({
  name: 'schoolAdminHandbookList',
  initialState: {
    isLoading: false,
    isCreating: false,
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
    builder.addCase(getHandbookList.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getHandbookList.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
  }
})

export const { changeParams } = schoolAdminHandbookSlice.actions

export default schoolAdminHandbookSlice.reducer