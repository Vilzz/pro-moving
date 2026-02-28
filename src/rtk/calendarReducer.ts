import { createSelector, createSlice } from '@reduxjs/toolkit'
import type { Calendar, CalendarBlockType, CalendarParamsType, PosterBlockType } from './types'
import type { RootState } from './store'

const initialState: Calendar = {
  params: {
    title: 'Default Calendar',
    quantity: 100,
    width: 297,
    springs: 1,
    cursor: '1',
  },
  poster: {
    paperType: 'k270',
    height: 210,
    colors: 1,
    lamination: false,
    uf: false,
    pikkolo: false,
  },
  blocks: [
    {
      base: {
        paperType: 'k270',
        height: 145,
        colors: 1,
        lamination: false,
        uf: false,
        withAd: false,
        adWidth: 0,
        adHeight: 0,
      },
      block: {
        blockId: 1,
        paperType: 'b80',
        width: 297,
        height: 145,
      },
    },
  ],
}

export const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setParams: (state, action: { payload: CalendarParamsType }) => {
      state.params = action.payload
    },
    setPoster: (state, action: { payload: PosterBlockType }) => {
      state.poster = action.payload
    },
    addBlock: (state, action: { payload: CalendarBlockType }) => {
      const newBlocksArray = [...state.blocks]
      newBlocksArray.push(action.payload)
      state.blocks = newBlocksArray
      state.params.springs = state.params.springs + 1
    },
    updateBlock: (state, action: { payload: CalendarBlockType }) => {
      const currentBlocks = state.blocks
      const currentBlockindex = currentBlocks.findIndex(
        (elem) => elem.block.blockId === action.payload.block.blockId,
      )
      currentBlocks.splice(currentBlockindex, 1, action.payload)
    },
    removeBlock: (state, action: { payload: number }) => {
      const currentBlocks = [...state.blocks]
      if (action.payload === currentBlocks.length) {
        currentBlocks.pop()
        state.blocks = currentBlocks
        state.params.springs = state.params.springs - 1
      } else {
        const lastblock = currentBlocks.pop() as CalendarBlockType
        if (lastblock?.block.blockId) {
          lastblock.block.blockId--
        }
        currentBlocks.pop()
        currentBlocks.push(lastblock)
        state.blocks = currentBlocks
        state.params.springs = state.params.springs - 1
      }
    },
  },
})

export const selectCalendar = (state: RootState) => state.calendar
export const selectCalendarParams = (state: RootState) => state.calendar.params
export const selectCalendarPoster = (state: RootState) => state.calendar.poster
export const selectCalendarBlocks = (state: RootState) => state.calendar.blocks

export const selectBlockByIndex = createSelector(
  [selectCalendarBlocks, (_state: RootState, index: number) => index],
  (items, index) => items.filter((_item, idx) => idx === index)[0],
)
export const { setParams, setPoster, addBlock, updateBlock, removeBlock } = calendarSlice.actions
export default calendarSlice.reducer
