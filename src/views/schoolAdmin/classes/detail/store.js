// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import toast from 'react-hot-toast'

import useApi from '@src/api'

import { closeModal } from './coursesModal/store'
import WS from '../../../../@core/ws'

export const getClass = createAsyncThunk('schoolAdmin/classes/get', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassesGet(payload)
  return response.data
})

export const attachCourseLesson = createAsyncThunk('schoolAdmin/classes/attachLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassAttachCourse(getState().schoolAdminClass.class.id, payload.lessonId)

  await dispatch(getClass(getState().schoolAdminClass.class.id))

  WS.getConnection().emit('class:courseChanged', {
    classId: getState().schoolAdminClass.class.id
  })

  dispatch(closeModal())
  return response.data
})

export const detachCourseLesson = createAsyncThunk('schoolAdmin/classes/detachLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassDetachCourse(getState().schoolAdminClass.class.id)

  await dispatch(getClass(getState().schoolAdminClass.class.id))

  WS.getConnection().emit('class:courseChanged', {
    classId: getState().schoolAdminClass.class.id
  })

  return response.data
})

export const updateRoomLink = createAsyncThunk('schoolAdmin/classes/updateRoomLink', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassUpdateRoomLink(getState().schoolAdminClass.class.id, payload)

  await dispatch(getClass(getState().schoolAdminClass.class.id))
  return response.data
})

export const endPersonalLesson = createAsyncThunk('schoolAdmin/classes/endPersonalLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassesEndPersonalLesson({
    classId: payload.classId,
    mark: payload.mark
  })

  WS.getConnection().emit('class:lessonEnded', {
    classId: getState().schoolAdminClass.class.id
  })

  if (payload.callback) {
    payload.callback()
  }

  await dispatch(getClass(getState().schoolAdminClass.class.id))
  return response.data
})

export const endGroupLesson = createAsyncThunk('schoolAdmin/classes/endGroupLesson', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassesEndGroupLesson(payload.classId, payload.students, payload.marks)

  WS.getConnection().emit('class:lessonEnded', {
    classId: getState().schoolAdminClass.class.id
  })

  if (payload.callback) {
    payload.callback()
  }

  await dispatch(getClass(getState().schoolAdminClass.class.id))
  return response.data
})

export const getVocabulary = createAsyncThunk('schoolAdmin/classes/vocabulary', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminVocabularyList(getState().schoolAdminClass.vocabulary.params)
  return response
})

export const changeClassExerciseSetting = createAsyncThunk('schoolAdmin/classes/changeClassExerciseSetting', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassChangeExerciseSetting(
    getState().schoolAdminClass.class.id, 
    payload.lessonId,
    payload.exerciseId,
    payload.params
  )

  dispatch(changeExerciseSetting({
    classId: getState().schoolAdminClass.class.id,
    lessonId: payload.lessonId,
    exerciseId: payload.exerciseId,
    params: payload.params
  }))

  WS.getConnection().emit('class:changeExerciseSetting', {
    classId: getState().schoolAdminClass.class.id,
    lessonId: payload.lessonId,
    exerciseId: payload.exerciseId,
    params: payload.params
  })
  return response.data
})

export const clearExerciseAnswers = createAsyncThunk('schoolAdmin/classes/clearExerciseAnswers', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassClearExerciseAnswers(
    getState().schoolAdminClass.class.id, 
    payload.lessonId,
    payload.exerciseId,
    payload.params
  )

  dispatch(clearExerciseAnswersState({
    classId: getState().schoolAdminClass.class.id,
    lessonId: payload.lessonId,
    exerciseId: payload.exerciseId,
    params: payload.params
  }))

  WS.getConnection().emit('class:clearExerciseAnswers', {
    classId: getState().schoolAdminClass.class.id,
    lessonId: payload.lessonId,
    exerciseId: payload.exerciseId,
    params: payload.params
  })
  return response.data
})

export const addAnswerApi = createAsyncThunk('schoolAdmin/classes/addAnswer', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminClassAddAnswer(payload.classId, payload.exerciseId, payload.isMultipleAnswers, payload.answer)
  return response.data
})

export const createHomework = createAsyncThunk('schoolAdmin/classes/homework/create', async (payload, { dispatch, getState }) => {
  try {
    const response = await useApi.schoolAdminClassCreateHomework(payload.classId, {
      exercises: payload.exercises
    })
  
    if (response.data.success) {
      toast.success('Домашню роботу додано', {
        duration: 5000
      })
  
      if (typeof payload.callback === 'function') {
        payload.callback()
      }
  
      await dispatch(getClass(getState().schoolAdminClass.class.id))
    }
  } catch (err) {
    if (err && err.response && err.response.data && err.response.data.message) {
      toast.error(err.response.data.message, {
        duration: 5000
      })
    } else {
      toast.error('Сталась помилка. Спробуйте ще раз.', {
        duration: 5000
      })
    }
  }
  
  return null
})

export const createHomeworkFromSection = createAsyncThunk('schoolAdmin/classes/homework/createFromSection', async (payload, { dispatch, getState }) => {
  try {
    const section = getState().schoolAdminClass.class.courseLesson.sections.find(s => s.isHomework)

    if (!section) {
      toast.error('Вправ для домашньої роботи не знайдено', {
        duration: 5000
      })

      return null
    }
    const exercises = section.exercises.map(ex => ex.id)

    if (exercises.length === 0) {
      toast.error('Вправ для домашньої роботи не знайдено', {
        duration: 5000
      })

      return null
    }

    const response = await useApi.schoolAdminClassCreateHomework(payload.classId, {
      exercises
    })
  
    if (response.data.success) {
      toast.success('Домашню роботу додано', {
        duration: 5000
      })
  
      if (typeof payload.callback === 'function') {
        payload.callback()
      }
  
      await dispatch(getClass(getState().schoolAdminClass.class.id))
    }
  } catch (err) {
    if (err && err.response && err.response.data && err.response.data.message) {
      toast.error(err.response.data.message, {
        duration: 5000
      })
    } else {
      toast.error('Сталась помилка. Спробуйте ще раз.', {
        duration: 5000
      })
    }
  }
  
  return null
})

export const schoolAdminClassSlice = createSlice({
  name: 'schoolAdminClass',
  initialState: {
    usersOnline: [],
    selectedGroupUser: null,
    selectedSection: null,
    isLoading: false,
    isEndGroupLessonModalOpened: false,
    isEndPersonalLessonModalOpened: false,
    isHomeWorkCreating: false,
    userAnswers: {},
    allAnswers: {},
    lesesonSettings: [],
    class: null,
    total: 0,
    params: {},
    vocabulary: {
      params: {
        itemsPerPage: 10,
        currentPage: 1,
        q: '',
        isLoadMore: false
      },
      items: [],
      isLoading: false,
      isMorePages: false
    }
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    changeVocabulary(state, action) {
      state.vocabulary = {
        ...state.vocabulary,
        ...action.payload
      }
    },
    addUsersOnline(state, action) {
      state.usersOnline = [
        ...state.usersOnline,
        ...action.payload,
      ]
    },
    removeUsersOnline(state, action) {
      state.usersOnline = [
        ...state.usersOnline.filter(uo => !action.payload.includes(uo))
      ]
    },
    setUsersOnline(state, action) {
      state.usersOnline = [...action.payload]
    },
    setActiveCourseLessonSection(state, action) {
      state.selectedSection = action.payload
    },
    setSelectedGroupUser(state, action) {
      state.selectedGroupUser = action.payload
      state.userAnswers =  state.allAnswers[action.payload]
    },
    setEndPersonalLessonModalOpened(state, action) {
      state.isEndPersonalLessonModalOpened = action.payload
    },
    setEndGroupLessonModalOpened(state, action) {
      state.isEndGroupLessonModalOpened = action.payload
    },
    clearExerciseAnswersState(state, action) {
      try {
      if (state.class.type === 'personal') {
        state.userAnswers[action.payload.exerciseId] = undefined
      } else {
        state.allAnswers[action.payload.params.userId][action.payload.exerciseId] = undefined

        if (parseInt(action.payload.params.userId) === parseInt(state.selectedGroupUser)) {
          state.userAnswers[action.payload.exerciseId] = undefined
        }
      }
      } catch (e) {
        console.log(e)
      }
    },
    changeExerciseSetting(state, action) {
      const isExerciseExist = state.lesesonSettings.find(
        ls => parseInt(ls.classId) === parseInt(action.payload.classId) &&
          parseInt(ls.lessonId) === parseInt(action.payload.lessonId) &&
          parseInt(ls.exerciseId) === parseInt(action.payload.exerciseId) &&
          ls.key === action.payload.params.key
      )

      if (isExerciseExist) {
        state.lesesonSettings = state.lesesonSettings.map((ls) => {
          if (
            parseInt(ls.classId) === parseInt(action.payload.classId) &&
            parseInt(ls.lessonId) === parseInt(action.payload.lessonId) &&
            parseInt(ls.exerciseId) === parseInt(action.payload.exerciseId) &&
            ls.key === action.payload.params.key
          ) {
            ls.value = parseInt(action.payload.params.value)
          }

          return ls
        })
      } else {
        state.lesesonSettings = [
          ...state.lesesonSettings,
          {
            classId: action.payload.classId,
            lessonId: action.payload.lessonId,
            exerciseId: action.payload.exerciseId,
            key: action.payload.params.key,
            value: action.payload.params.value
          }
        ]
      }
    },
    addTeacherAnswer(state, action) {
      if (!action.payload.isMultipleAnswers) {
        state.userAnswers[action.payload.exerciseId] = action.payload.answer
      } else {
        if (action.payload.isMultipleTest) {
          if (state.userAnswers[action.payload.exerciseId]) {
            if (state.userAnswers[action.payload.exerciseId].find(ma => ma.questionIndex === action.payload.answer.questionIndex)) {
              state.userAnswers[action.payload.exerciseId] = state.userAnswers[action.payload.exerciseId].map(ma => {
                if (ma.questionIndex === action.payload.answer.questionIndex) {
                  ma.answer.push(action.payload.answer.answer)
                }
  
                return ma
              })
            } else {
              state.userAnswers[action.payload.exerciseId].push({
                questionIndex: action.payload.answer.questionIndex,
                answer: [action.payload.answer.answer]
              })
            }
            
          } else {
            state.userAnswers[action.payload.exerciseId] = [{
              questionIndex: action.payload.answer.questionIndex,
              answer: [action.payload.answer.answer]
            }]
          }
        } else {
          if (state.userAnswers[action.payload.exerciseId]) {
            state.userAnswers[action.payload.exerciseId].push(action.payload.answer)
          } else {
            state.userAnswers[action.payload.exerciseId] = [action.payload.answer]
          }
        }
      }

      if (state.class.type === 'group') {
        // Update all answers
        for (let studentId of Object.keys(state.allAnswers)) {
          // Add to all answers
          if (!state.allAnswers[studentId]) {
            state.allAnswers[studentId] = {}
          }

          if (!action.payload.isMultipleAnswers) {
            state.allAnswers[studentId][action.payload.exerciseId] = action.payload.answer
          } else {
            if (action.payload.isMultipleTest) {
              if (state.allAnswers[studentId][action.payload.exerciseId]) {
                if (state.allAnswers[studentId][action.payload.exerciseId].find(ma => ma.questionIndex === action.payload.answer.questionIndex)) {
                  state.allAnswers[studentId][action.payload.exerciseId] = state.allAnswers[studentId][action.payload.exerciseId].map(ma => {
                    if (ma.questionIndex === action.payload.answer.questionIndex) {
                      ma.answer.push(action.payload.answer.answer)
                    }
      
                    return ma
                  })
                } else {
                  state.allAnswers[studentId][action.payload.exerciseId].push({
                    questionIndex: action.payload.answer.questionIndex,
                    answer: [action.payload.answer.answer]
                  })
                }
                
              } else {
                state.allAnswers[studentId][action.payload.exerciseId] = [{
                  questionIndex: action.payload.answer.questionIndex,
                  answer: [action.payload.answer.answer]
                }]
              }
            } else {
              if (state.allAnswers[studentId][action.payload.exerciseId]) {
                state.allAnswers[studentId][action.payload.exerciseId].push(action.payload.answer)
              } else {
                state.allAnswers[studentId][action.payload.exerciseId] = [action.payload.answer]
              }
            }
          }
        }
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
            if (action.payload.isMultipleTest) {
              if (state.userAnswers[action.payload.exerciseId]) {
                if (state.userAnswers[action.payload.exerciseId].find(ma => ma.questionIndex === action.payload.answer.questionIndex)) {
                  state.userAnswers[action.payload.exerciseId] = state.userAnswers[action.payload.exerciseId].map(ma => {
                    if (ma.questionIndex === action.payload.answer.questionIndex) {
                      ma.answer.push(action.payload.answer.answer)
                    }
      
                    return ma
                  })
                } else {
                  state.userAnswers[action.payload.exerciseId].push({
                    questionIndex: action.payload.answer.questionIndex,
                    answer: [action.payload.answer.answer]
                  })
                }
                
              } else {
                state.userAnswers[action.payload.exerciseId] = [{
                  questionIndex: action.payload.answer.questionIndex,
                  answer: [action.payload.answer.answer]
                }]
              }
            } else {
              if (state.userAnswers[action.payload.exerciseId]) {
                state.userAnswers[action.payload.exerciseId].push(action.payload.answer)
              } else {
                state.userAnswers[action.payload.exerciseId] = [action.payload.answer]
              }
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
          if (action.payload.isMultipleTest) {
            if (state.allAnswers[action.payload.userId][action.payload.exerciseId]) {
              if (state.allAnswers[action.payload.userId][action.payload.exerciseId].find(ma => ma.questionIndex === action.payload.answer.questionIndex)) {
                state.allAnswers[action.payload.userId][action.payload.exerciseId] = state.allAnswers[action.payload.userId][action.payload.exerciseId].map(ma => {
                  if (ma.questionIndex === action.payload.answer.questionIndex) {
                    ma.answer.push(action.payload.answer.answer)
                  }
    
                  return ma
                })
              } else {
                state.allAnswers[action.payload.userId][action.payload.exerciseId].push({
                  questionIndex: action.payload.answer.questionIndex,
                  answer: [action.payload.answer.answer]
                })
              }
              
            } else {
              state.allAnswers[action.payload.userId][action.payload.exerciseId] = [{
                questionIndex: action.payload.answer.questionIndex,
                answer: [action.payload.answer.answer]
              }]
            }
          } else {
            if (state.allAnswers[action.payload.userId][action.payload.exerciseId]) {
              state.allAnswers[action.payload.userId][action.payload.exerciseId].push(action.payload.answer)
            } else {
              state.allAnswers[action.payload.userId][action.payload.exerciseId] = [action.payload.answer]
            }
          }
        }
      }

      // Personal
      if (state.class.type === 'personal') {
        if (!action.payload.isMultipleAnswers) {
          state.userAnswers[action.payload.exerciseId] = action.payload.answer
        } else {
          if (action.payload.isMultipleTest) {
            if (state.userAnswers[action.payload.exerciseId]) {
              if (state.userAnswers[action.payload.exerciseId].find(ma => ma.questionIndex === action.payload.answer.questionIndex)) {
                state.userAnswers[action.payload.exerciseId] = state.userAnswers[action.payload.exerciseId].map(ma => {
                  if (ma.questionIndex === action.payload.answer.questionIndex) {
                    ma.answer.push(action.payload.answer.answer)
                  }
    
                  return ma
                })
              } else {
                state.userAnswers[action.payload.exerciseId].push({
                  questionIndex: action.payload.answer.questionIndex,
                  answer: [action.payload.answer.answer]
                })
              }
              
            } else {
              state.userAnswers[action.payload.exerciseId] = [{
                questionIndex: action.payload.answer.questionIndex,
                answer: [action.payload.answer.answer]
              }]
            }
          } else {
            if (state.userAnswers[action.payload.exerciseId]) {
              state.userAnswers[action.payload.exerciseId].push(action.payload.answer)
            } else {
              state.userAnswers[action.payload.exerciseId] = [action.payload.answer]
            }
          }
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

    builder.addCase(getVocabulary.pending, (state) => {
      state.vocabulary.isLoading = true
    })
    builder.addCase(getVocabulary.fulfilled, (state, action) => {
      if (state.vocabulary.params.isLoadMore) {
        state.vocabulary.items = state.vocabulary.items.concat(action.payload.data.data)
        state.vocabulary.params.isLoadMore = false
      } else {
        state.vocabulary.items = action.payload.data.data
      }

      state.vocabulary.isLoading = false
      state.vocabulary.isMorePages = parseInt(action.payload.data._meta.pagination.total) > parseInt(state.vocabulary.params.itemsPerPage) * parseInt(state.vocabulary.params.currentPage)
    })

    builder.addCase(createHomework.pending, (state) => {
      state.isHomeWorkCreating = true
    })
    builder.addCase(createHomework.rejected, (state, action) => {
      state.isHomeWorkCreating = false

    })
    builder.addCase(createHomework.fulfilled, (state, action) => {
      state.isHomeWorkCreating = false
    })

    builder.addCase(createHomeworkFromSection.pending, (state) => {
      state.isHomeWorkCreating = true
    })
    builder.addCase(createHomeworkFromSection.rejected, (state, action) => {
      state.isHomeWorkCreating = false

    })
    builder.addCase(createHomeworkFromSection.fulfilled, (state, action) => {
      state.isHomeWorkCreating = false
    })
  }
})

export const { addUsersOnline, setEndPersonalLessonModalOpened, removeUsersOnline, setUsersOnline, changeParams, setActiveCourseLessonSection, setSelectedGroupUser, setEndGroupLessonModalOpened, addAnswer, addTeacherAnswer, changeExerciseSetting, changeVocabulary, clearExerciseAnswersState } = schoolAdminClassSlice.actions

export default schoolAdminClassSlice.reducer