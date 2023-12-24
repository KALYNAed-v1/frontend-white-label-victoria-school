// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'
import toast from 'react-hot-toast'

export const getMarathonsList = createAsyncThunk('schoolAdmin/marathons/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminMarathonsList(getState().schoolAdminMarathonsList.params)
  return response.data
})

export const schoolAdminMarathonsSlice = createSlice({
  name: 'schoolAdminMarathonsList',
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
    builder.addCase(getMarathonsList.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getMarathonsList.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
  }
})

export const { changeParams } = schoolAdminMarathonsSlice.actions

export default schoolAdminMarathonsSlice.reducer