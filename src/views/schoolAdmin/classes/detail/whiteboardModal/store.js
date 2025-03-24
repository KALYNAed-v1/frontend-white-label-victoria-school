// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClassWhiteboard = createAsyncThunk('schoolAdmin/classes/whiteboard', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassCoursesWhiteboardGet(payload)
  return response.data
})

export const setClassWhiteboard = createAsyncThunk('schoolAdmin/classes/whiteboard/set', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassCoursesWhiteboardSet(payload.classId, payload.operations)
  return response.data
})

export const schoolAdminClassWhiteboardSlice = createSlice({
  name: 'schoolAdminClassWhiteboard',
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
    
    builder.addCase(setClassWhiteboard.fulfilled, (state, action) => {
      state.data = action.payload.data.operations
    })
  }
})

export const { openModal, closeModal } = schoolAdminClassWhiteboardSlice.actions

export default schoolAdminClassWhiteboardSlice.reducer