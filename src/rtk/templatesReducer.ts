import { createSlice, createSelector } from '@reduxjs/toolkit'
import type { Calendar } from './types'
import type { RootState } from './store'

const initialState: Calendar[] = []

const templatesSlice = createSlice({
  name: 'templates',
  initialState,
  reducers: {
    addCalendarTemplate: (state, action: { payload: Calendar }) => {
      const newState = [...state]
      state = [...newState, action.payload]
    },
    removeCalendarTemplate: (state, action: { payload: number }) => {
      const newState = [...state]
      state = newState.filter((_, idx) => idx !== action.payload)
    },
  },
})
export const selectTemplates = (state: RootState) => state.templates

// Использование параметризированного селектора в компоненте:
// const template = useSelector((state: RootState) =>
//  selectTemplateByIndex(state, [передать индекс элемента (1)])
//);
export const selectTemplateByIndex = createSelector(
  [selectTemplates, (_state: RootState, index: number) => index],
  (items, index) => items.filter((_item, idx) => idx === index),
)
export const { addCalendarTemplate, removeCalendarTemplate } = templatesSlice.actions

export default templatesSlice.reducer
