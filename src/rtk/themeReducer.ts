import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'
export type Theme = 'dark' | 'light'
interface ThemeState {
  mode: Theme
}
const initialMode = (localStorage.getItem('theme') as Theme) || 'light'
const initialState: ThemeState = {
  mode: initialMode,
}

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', state.mode)
    },
    setTheme: (state, action: { payload: Theme }) => {
      state.mode = action.payload
      localStorage.setItem('theme', state.mode)
    },
  },
})
export const { toggleTheme, setTheme } = themeSlice.actions
export const themeSelector = (state: RootState) => state.theme
export default themeSlice.reducer
