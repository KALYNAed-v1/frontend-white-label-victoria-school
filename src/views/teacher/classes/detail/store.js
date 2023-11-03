// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

import { closeModal } from './coursesModal/store'
import WS from '../../../../@core/ws'

export const getClass = createAsyncThunk('teacher/classes/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassesGet(payload)
  return response.data
})

export const attachCourseLesson = createAsyncThunk('teacher/classes/attachLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassAttachCourse(getState().teacherClass.class.id, payload.lessonId)

  await dispatch(getClass(getState().teacherClass.class.id))

  WS.getConnection().emit('class:courseChanged', {
    classId: getState().teacherClass.class.id
  })

  dispatch(closeModal())
  return response.data
})

export const endPersonalLesson = createAsyncThunk('teacher/classes/endPersonalLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassesEndPersonalLesson(payload)

  await dispatch(getClass(getState().teacherClass.class.id))
  return response.data
})

export const endGroupLesson = createAsyncThunk('teacher/classes/endGroupLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.teacherClassesEndGroupLesson(payload.classId, payload.students)

  await dispatch(getClass(getState().teacherClass.class.id))
  return response.data
})


export const teacherClassSlice = createSlice({
  name: 'teacherClass',
  initialState: {
    selectedGroupUser: null,
    selectedSection: null,
    isLoading: false,
    isEndGroupLessonModalOpened: false,
    userAnswers: {},
    allAnswers: {},
    class: null,
    total: 0,
    params: {},
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    setActiveCourseLessonSection(state, action) {
      state.selectedSection = action.payload
    },
    setSelectedGroupUser(state, action) {
      state.selectedGroupUser = action.payload
    },
    setEndGroupLessonModalOpened(state, action) {
      state.isEndGroupLessonModalOpened = action.payload
    },
    addAnswer(state, action) {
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
  },
  extraReducers: (builder) => {
    builder.addCase(getClass.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getClass.fulfilled, (state, action) => {
      state.class = action.payload.data.class
      

      if (action.payload.data.class.type === 'personal') {
        state.userAnswers = action.payload.data.answers
      } else if (action.payload.data.class.type === 'group') {
        if (action.payload.data.class.group && action.payload.data.class.group.groupUsers && action.payload.data.class.group.groupUsers.length > 0) {
          state.userAnswers = action.payload.data.answers[action.payload.data.class.group.groupUsers[0].userId]
          state.selectedGroupUser = action.payload.data.class.group.groupUsers[0].userId
        }
      }

      if (state.class.courseLesson) {
        state.class.courseLesson.sections = state.class.courseLesson.sections.sort((a, b) => parseInt(a.position) - parseInt(b.position))

        if (!state.selectedSection) {
          state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
        } else {
          const isSectionExist = state.class.courseLesson.sections.length > 0 && state.class.courseLesson.sections.find(s => s.id === state.selectedSection) !== undefined

          if (!isSectionExist) {
            state.selectedSection = state.class.courseLesson.sections.length > 0 ? state.class.courseLesson.sections[0].id : null
          }
        }
      }
      

      state.isLoading = false
    })

    // End personal lesson
    builder.addCase(endPersonalLesson.rejected, (state) => {
      alert('Урок ще не почався або в користувача вичерпано допустимий ліміт уроків')
    })
    builder.addCase(endPersonalLesson.fulfilled, (state) => {
      alert('Урок успішно проведено!')
    })

    // End group lesson
    builder.addCase(endGroupLesson.rejected, (state) => {
      alert('Урок ще не почався або в одного із користувача вичерпано допустимий ліміт уроків')
    })
    builder.addCase(endGroupLesson.fulfilled, (state) => {
      state.isEndGroupLessonModalOpened = false
      alert('Урок успішно проведено!')
    })
  }
})

export const { changeParams, setActiveCourseLessonSection, setSelectedGroupUser, setEndGroupLessonModalOpened, addAnswer } = teacherClassSlice.actions

export default teacherClassSlice.reducer