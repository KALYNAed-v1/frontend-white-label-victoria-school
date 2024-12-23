// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getLessonsStudentsDocuments = createAsyncThunk('students/documents', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentLessonsStudentsDocumentsList(payload, getState().studentLessonsStudentsDocuments.params)
  return response.data
})

export const studentLessonsStudentsDocumentsSlice = createSlice({
  name: 'studentLessonsStudentsDocuments',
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
    builder.addCase(getLessonsStudentsDocuments.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getLessonsStudentsDocuments.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })
    
  }
})

export const { changeParams } = studentLessonsStudentsDocumentsSlice.actions

export default studentLessonsStudentsDocumentsSlice.reducer