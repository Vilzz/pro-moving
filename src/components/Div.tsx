import { styled, type SxProps, type Theme } from '@mui/material/styles'

const DivContainer = styled('div')({
  display: 'flex',
  flexDirection: 'row',
  gap: '1rem',
  justifyContent: 'center',
  alignItems: 'center',
})
type DivProps = {
  children?: React.ReactNode
  sx?: SxProps<Theme> | undefined
}
export const Div = ({ children, sx }: DivProps) => {
  return <DivContainer sx={sx}>{children}</DivContainer>
}
