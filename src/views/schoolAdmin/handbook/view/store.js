// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'
import toast from 'react-hot-toast'

export const getHandbook = createAsyncThunk('schoolAdmin/handbook/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminHandbookGet(payload)
  return response.data
})

export const schoolAdminHandbookSlice = createSlice({
  name: 'schoolAdminHandbookView',
  initialState: {
    isLoading: false,
    data: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getHandbook.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getHandbook.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.isLoading = false
    })
  }
})

export const { changeParams } = schoolAdminHandbookSlice.actions

export default schoolAdminHandbookSlice.reducer