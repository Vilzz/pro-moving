export const basePaperTypes = [
  { value: 'k270', label: 'Картон 270 гр/м²' },
  { value: 'b300', label: 'Мел. бумага 300 гр/м²' },
]
export const blockPaperTypes = [
  { value: 'b80', label: 'Офс. бумага 80 гр/м²' },
  { value: 'b90', label: 'Мел. бумага 90 гр/м²' },
]
export const widthVariants = [297, 340, 370]
export const heightVariants = [145, 160, 168]

export const getCursorLabel = (key: string) => {
  const cursorList: Record<string, string> = cursorsList.reduce(
    (acc: Record<string, string>, { cursorId, cursorLabel }) => ({
      ...acc,
      [cursorId]: cursorLabel,
    }),
    {},
  )
  return cursorList[key]
}
export const cursorsList: { cursorId: string; cursorLabel: string }[] = [
  { cursorId: '1', cursorLabel: 'Курсор на ленте' },
  { cursorId: '2', cursorLabel: 'Магнитный курсор' },
]

export const colorVariants = [1, 2, 3, 4, 6]
export const booleanVariants = [true, false]
export const posterHeightVariants = [210, 250]
