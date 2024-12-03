// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getMarathonsCourses = createAsyncThunk('schoolAdmin/marathons/courses/list', async (payload, { dispatch, getState }) => {
    const response = await useApi.schoolAdminMarathonsCourses(payload, getState().schoolAdminMarathonsViewCourses.params)
    return response.data
  })

export const appUsersSlice = createSlice({
    name: 'schoolAdminMarathonsViewCourses',
    initialState: {
      data: [],
      kalynaAcademy: [],
      total: 0,
      params: {},
      selectedCourse: null
    },
    reducers: {},
    extraReducers: (builder) => {
      
      builder.addCase(getMarathonsCourses.fulfilled, (state, action) => {
        state.data = action.payload.data.filter(item => !item.isKalynaAcademy)
        state.kalynaAcademy = action.payload.data.filter(item => item.isKalynaAcademy)
        state.params = action.payload.params
        state.total = action.payload.total
      })
      
    }
  })
  
  export default appUsersSlice.reducer