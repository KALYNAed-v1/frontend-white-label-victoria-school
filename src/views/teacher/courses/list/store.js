// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getData = createAsyncThunk('teacher/courses/getData', async params => {
  const response = await useApi.teacherGetCourses(params)
  return {
    params,
    data: response.data.data,
    total: response.data['_meta']['pagination']['total'] || 0
  }
})

export const addCourse = createAsyncThunk('teacher/courses/addCourse', async (data) => {
  const response = await useApi.teacherCreateCourse(data)
  return response.data.data
})

export const deleteCourse = createAsyncThunk('teacher/courses/deleteCourse', async (id, { dispatch, getState }) => {
  await useApi.teacherDeleteCourse(id)
  await dispatch(getData(getState().teacherCourses.params))

  return id
})

export const appUsersSlice = createSlice({
  name: 'teacherCourses',
  initialState: {
    data: [],
    total: 0,
    params: {},
    selectedCourse: null
  },
  reducers: {},
  extraReducers: {
    [getData.fulfilled]: (state, action) => {
      console.log('test', action)
      state.data = action.payload.data
      state.params = action.payload.params
      state.total = action.payload.total
    }
  }
})

export default appUsersSlice.reducer
