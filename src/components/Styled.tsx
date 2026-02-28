import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import { styled } from '@mui/material/styles'

export const PopperWrapper = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  border: '1px solid',
  borderColor: theme.palette.grey[600],
  borderRadius: '5px',
  paddingLeft: '0.5rem',
  paddingRight: '1rem',
  boxShadow: theme.shadows[5],
  display: 'flex',
  justifyItems: 'center',
  alignItems: 'center',
  gap: '1rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
}))

export const CalendarPaper = styled(Paper)(({ theme }) => ({
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
  paddingTop: '0.5rem',
  paddingBottom: '0.5rem',
  borderRadius: '5px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'flex-start',
  alignItems: 'flex-start',
  gap: '0.4rem',
  backgroundColor: theme.palette.background.default,
}))
