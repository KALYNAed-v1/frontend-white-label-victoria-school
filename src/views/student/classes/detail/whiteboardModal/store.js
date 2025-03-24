// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClassWhiteboard = createAsyncThunk('student/classes/whiteboard', async (payload, { dispatch, getState }) => {
  const response = await useApi.studentClassCoursesWhiteboardGet(payload)
  return response.data
})

export const studentClassWhiteboardSlice = createSlice({
  name: 'studentClassWhiteboard',
  initialState: {
    isModalOpened: false,
    isLoading: false,
    data: []
  },
  reducers: {
    openModal(state, action) {
      state.isModalOpened = true
    },
    closeModal(state, action) {
      state.isModalOpened = false
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getClassWhiteboard.pending, (state) => {
      state.isLoading = true
    })
    
    builder.addCase(getClassWhiteboard.fulfilled, (state, action) => {
      state.data = action.payload.data.operations
      state.isLoading = false
    })
  }
})

export const { openModal, closeModal } = studentClassWhiteboardSlice.actions

export default studentClassWhiteboardSlice.reducer