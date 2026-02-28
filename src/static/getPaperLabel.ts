import { basePaperTypes, blockPaperTypes } from './constants'

export const getBasePaperLabel = (val: string) =>
  basePaperTypes.filter(({ value }) => value === val)[0].label
export const getBlockPaperLabel = (val: string) => {
  console.log(val)

  return blockPaperTypes.filter(({ value }) => value === val)[0].label
}
