// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'
import toast from 'react-hot-toast'

export const getMarathonsList = createAsyncThunk('schoolAdmin/marathonsMy/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminMarathonsMyList(getState().schoolAdminMarathonsMyList.params)
  return response.data
})

export const schoolAdminMarathonsMyListSlice = createSlice({
  name: 'schoolAdminMarathonsMyList',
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

export const { changeParams } = schoolAdminMarathonsMyListSlice.actions

export default schoolAdminMarathonsMyListSlice.reducer