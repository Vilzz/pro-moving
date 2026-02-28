// Постер календаря
export type PosterBlockType = {
  paperType: string
  height: number
  colors: number
  lamination: boolean
  uf: boolean
  pikkolo: false
}
// Календарный блок
export type BlockType = {
  blockId: number
  paperType: string
  width: number
  height: number
}

export type CalendarBlockType = {
  base: Omit<PosterBlockType, 'pikkolo'> & { withAd: boolean; adWidth: number; adHeight: number }
  block: BlockType
}

export type CalendarParamsType = {
  title: string
  quantity: number
  width: number
  springs: number
  cursor: string
}
export type Calendar = {
  params: CalendarParamsType
  poster: PosterBlockType
  blocks: CalendarBlockType[]
}
