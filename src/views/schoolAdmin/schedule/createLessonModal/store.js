// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const schoolAdminScheduleCreateLessonModalSlice = createSlice({
  name: 'schoolAdminScheduleCreateLessonModal',
  initialState: {
    isModalOpened: false,
    isLoading: false,
    data: null,
    params: {
     
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    closeModal(state, action) {
      state.params = { lessonId: null }
      state.isModalOpened = false
      state.isLoading = false
      state.data = null
    },
    openModal(state, action) {
      state.isModalOpened = true
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(getschoolAdminScheduleDetail.pending, (state) => {
    //   state.isLoading = true
    //   state.isModalOpened = true
    // })
    // builder.addCase(getschoolAdminScheduleDetail.fulfilled, (state, action) => {
    //   state.data = action.payload.data.lesson
    //   // state.total = action.payload._meta.pagination.total
    //   state.isLoading = false
    // })
    
  }
})

export const { changeParams, closeModal, openModal } = schoolAdminScheduleCreateLessonModalSlice.actions

export default schoolAdminScheduleCreateLessonModalSlice.reducer