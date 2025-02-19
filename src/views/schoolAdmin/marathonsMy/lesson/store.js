// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import toast from 'react-hot-toast'

import useApi from '@src/api'

export const getMarathonWithLesson = createAsyncThunk('schoolAdmin/marathonsMy/lesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminMarathonsMyLessonGet(payload.marathonId, payload.lessonId, payload)
  return response.data
})


export const schoolAdminClassHomeworkSlice = createSlice({
  name: 'schoolAdminMarathonsLesson',
  initialState: {
    selectedGroupUser: null,
    isLoading: false,
    userAnswers: {},
    allAnswers: {},
    marathon: null,
    members: [],
    isStatusChanging: false,
    selectedSection: null,
  },
  reducers: {
    setSelectedGroupUser(state, action) {
      state.selectedGroupUser = action.payload
      state.userAnswers =  state.allAnswers[action.payload]
    },
    setActiveCourseLessonSection(state, action) {
      state.selectedSection = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getMarathonWithLesson.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getMarathonWithLesson.fulfilled, (state, action) => {
      state.marathon = action.payload.data.marathon
      state.members = action.payload.data.members
      
      if (action.payload.data.members && action.payload.data.members.length > 0) {
        state.userAnswers = action.payload.data.answers[action.payload.data.members[0].id]
        state.selectedGroupUser = action.payload.data.members[0].id
        state.allAnswers = action.payload.data.answers
      }

      if (state.marathon) {
        state.marathon.courseLesson.sections = state.marathon.courseLesson.sections.sort((a, b) => parseInt(a.position) - parseInt(b.position))

        if (!state.selectedSection) {
          state.selectedSection = state.marathon.courseLesson.sections.length > 0 ? state.marathon.courseLesson.sections[0].id : null
        } else {
          const isSectionExist = state.marathon.courseLesson.sections.length > 0 && state.marathon.courseLesson.sections.find(s => s.id === state.selectedSection) !== undefined

          if (!isSectionExist) {
            state.selectedSection = state.marathon.courseLesson.sections.length > 0 ? state.marathon.courseLesson.sections[0].id : null
          }
        }
      }

      state.isLoading = false
    })
  }
})

export const { setActiveCourseLessonSection, setSelectedGroupUser } = schoolAdminClassHomeworkSlice.actions

export default schoolAdminClassHomeworkSlice.reducer