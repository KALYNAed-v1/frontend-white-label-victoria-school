// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import useApi from '@src/api'

export const getVocabulary = createAsyncThunk('schoolAdmin/vocabulary', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminVocabularyList(getState().schoolAdminVocabulary.params)
  return response.data
})

// export const createVocabulary = createAsyncThunk('schoolAdmin/vocabulary/create', async (payload, { dispatch, getState }) => {
//   const response = await useApi.schoolAdminVocabularyCreate(payload)

//   await dispatch(getVocabulary())

//   return response.data
// })

export const deleteVocabulary = createAsyncThunk('schoolAdmin/vocabulary/delete', async (payload, { dispatch, getState }) => {
  const response = await useApi.schoolAdminVocabularyDelete(payload)

  await dispatch(getVocabulary())

  return response.data
})

export const schoolAdminVocabularySlice = createSlice({
  name: 'schoolAdminVocabulary',
  initialState: {
    isLoading: false,
    isProcessing: false,
    isCreateModalOpened: false,
    data: [],
    total: 0,
    params: {
      itemsPerPage: 10,
      currentPage: 1,
      q: '',
      userId: null
    },
  },
  reducers: {
    changeParams(state, action) {
      state.params = {...state.params, ...action.payload }
    },
    toggleCreateModal(state, action) {
      state.isCreateModalOpened = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getVocabulary.pending, (state) => {
      state.isLoading = true
    })
    builder.addCase(getVocabulary.fulfilled, (state, action) => {
      state.data = action.payload.data
      state.total = action.payload._meta.pagination.total
      state.isLoading = false
    })

    // builder.addCase(createVocabulary.pending, (state) => {
    //   state.isProcessing = true
    // })
    // builder.addCase(createVocabulary.fulfilled, (state, action) => {
    //   state.isProcessing = false
    // })
    
    // builder.addCase(deleteVocabulary.pending, (state) => {
    //   state.isProcessing = true
    // })
    // builder.addCase(deleteVocabulary.fulfilled, (state, action) => {
    //   state.isProcessing = false
    // })
  }
})

export const { changeParams, toggleCreateModal } = schoolAdminVocabularySlice.actions

export default schoolAdminVocabularySlice.reducer