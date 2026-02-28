import { useTheme } from '@mui/material'
import Stack from '@mui/material/Stack'
import type { ReactElement, ReactNode } from 'react'

type RowStackProps = {
  children: ReactElement | ReactNode
}

export const RowStack = ({ children }: RowStackProps) => {
  const theme = useTheme()
  return (
    <Stack
      direction='row'
      justifyContent='space-between'
      alignItems='center'
      px='1rem'
      sx={{
        px: 1,
        py: 0,
        width: '100%',
        borderBottom: '1px solid',
        borderColor: theme.palette.grey[600],
        maxHeight: '32px',
      }}
    >
      {children}
    </Stack>
  )
}
