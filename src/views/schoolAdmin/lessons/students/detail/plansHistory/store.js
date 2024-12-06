// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getStudentPlansHistory = createAsyncThunk('schoolAdmin/lessons/students/plansHistory/list', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminStudentsPlansHistoryList(payload, {
    ...getState().schoolAdminStudentsPlansHistory.params
  })

  return response.data
})

export const schoolAdminStudentsPlansHistorySlice = createSlice({
  name: 'schoolAdminStudentsPlansHistory',
  initialState: {
    isLoading: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getStudentPlansHistory.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getStudentPlansHistory.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = schoolAdminStudentsPlansHistorySlice.actions

export default schoolAdminStudentsPlansHistorySlice.reducer