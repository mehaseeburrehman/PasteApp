import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/paste_Slice'

export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
})