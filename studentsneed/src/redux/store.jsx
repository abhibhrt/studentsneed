import { configureStore } from '@reduxjs/toolkit'
import collegeReducer from './public/collegeSlice'
import applicationReducer from './public/applicationSlice'

const store = configureStore({
  reducer: {
    colleges: collegeReducer,
    applications: applicationReducer,
  }
})

export default store