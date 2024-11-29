// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import toast from 'react-hot-toast'

import useApi from '@src/api'

export const getHomework = createAsyncThunk('schoolAdmin/allClasses/homework/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminAllClassesHomeworkGet(payload.classId, payload.homeworkId, {})
  return response.data
})


export const schoolAdminAllClassesHomeworkSlice = createSlice({
  name: 'schoolAdminAllClassesHomework',
  initialState: {
    selectedGroupUser: null,
    isLoading: false,
    userAnswers: {},
    allAnswers: {},
    class: null,
    isStatusChanging: false,
  },
  reducers: {
    setSelectedGroupUser(state, action) {
      state.selectedGroupUser = action.payload
      state.userAnswers =  state.allAnswers[action.payload]
    },
    
    clearExerciseAnswersState(state, action) {
      state.allAnswers[payload.params.userId][action.payload.exerciseId] = undefined
      
      if (parseInt(action.payload.params.userId) === parseInt(state.selectedGroupUser)) {
        state.userAnswers[action.payload.exerciseId] = undefined
      }
    },
    addAnswer(state, action) {
      // Group
      if (state.class.type === 'group') {
        // Selected user
        if (parseInt(action.payload.userId) === parseInt(state.selectedGroupUser)) {
          if (!action.payload.isMultipleAnswers) {
            state.userAnswers[action.payload.exerciseId] = action.payload.answer
          } else {
            if (state.userAnswers[action.payload.exerciseId]) {
              state.userAnswers[action.payload.exerciseId].push(action.payload.answer)
            } else {
              state.userAnswers[action.payload.exerciseId] = [action.payload.answer]
            }
          }
        }

        // Add to all answers
        if (!state.allAnswers[action.payload.userId]) {
          state.allAnswers[action.payload.userId] = {}
        }

        if (!action.payload.isMultipleAnswers) {
          state.allAnswers[action.payload.userId][action.payload.exerciseId] = action.payload.answer
        } else {
          if (state.allAnswers[action.payload.userId][action.payload.exerciseId]) {
            state.allAnswers[action.payload.userId][action.payload.exerciseId].push(action.payload.answer)
          } else {
            state.allAnswers[action.payload.userId][action.payload.exerciseId] = [action.payload.answer]
          }
        }
      }

      // Personal
      if (state.class.type === 'personal') {
        if (!action.payload.isMultipleAnswers) {
          state.userAnswers[action.payload.exerciseId] = action.payload.answer
        } else {
          if (state.userAnswers[action.payload.exerciseId]) {
            state.userAnswers[action.payload.exerciseId].push(action.payload.answer)
          } else {
            state.userAnswers[action.payload.exerciseId] = [action.payload.answer]
          }
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getHomework.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getHomework.fulfilled, (state, action) => {
      state.class = action.payload.data.class
      state.class.homework = action.payload.data.homework
      state.lesesonSettings = action.payload.data.lesesonSettings
      

      if (action.payload.data.class.type === 'personal') {
        state.userAnswers = action.payload.data.answers
      } else if (action.payload.data.class.type === 'group') {
        if (action.payload.data.class.group && action.payload.data.class.group.groupUsers && action.payload.data.class.group.groupUsers.length > 0) {
          state.userAnswers = action.payload.data.answers[action.payload.data.class.group.groupUsers[0].userId]
          state.selectedGroupUser = action.payload.data.class.group.groupUsers[0].userId
          state.allAnswers = action.payload.data.answers
        }
      }      

      state.isLoading = false
    })
  }
})

export const { setSelectedGroupUser, addAnswer } = schoolAdminAllClassesHomeworkSlice.actions

export default schoolAdminAllClassesHomeworkSlice.reducer