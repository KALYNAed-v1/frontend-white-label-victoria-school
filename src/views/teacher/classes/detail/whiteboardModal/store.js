// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getClassWhiteboard = createAsyncThunk('teacher/classes/whiteboard', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassCoursesWhiteboardGet(payload)
  return response.data
})

export const setClassWhiteboard = createAsyncThunk('teacher/classes/whiteboard/set', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassCoursesWhiteboardSet(payload.classId, payload.operations)
  return response.data
})

export const teacherClassWhiteboardSlice = createSlice({
  name: 'teacherClassWhiteboard',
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

export const { openModal, closeModal } = teacherClassWhiteboardSlice.actions

export default teacherClassWhiteboardSlice.reducer