import { NavLink } from 'react-router'
import Box from '@mui/material/Box'
import { styled, Typography, useTheme } from '@mui/material'
import { selectTemplates } from './rtk/templatesReducer'
import { useSelector } from 'react-redux'

const FlexBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  width: '100%',
  height: '100%',
  justifyContent: 'center',
  alignItems: 'flex-start',
  gap: '1rem',
  padding: '1rem',
  flexWrap: 'wrap',
  backgroundColor: theme.palette.background.default,
}))
const CalendarExample = styled(Box)(({ theme }) => ({
  padding: '1rem',
  borderRadius: '7px',
  textAlign: 'center',
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[1],
  minWidth: '20rem',
  height: '260px',
  '&:hover': {
    backgroundColor: theme.palette.grey[400],
  },
}))

export const Home = () => {
  const theme = useTheme()
  const templates = useSelector(selectTemplates)
  return (
    <FlexBox>
      {templates.length > 0 ? (
        templates.map(({ params: { title } }, idx) => (
          <NavLink to={`/calendar/${idx}`} key={title + idx}>
            <CalendarExample>
              <Typography variant='h6' sx={{ color: theme.palette.primary.contrastText }}>
                {title}
              </Typography>
            </CalendarExample>
          </NavLink>
        ))
      ) : (
        <Typography variant='h5'>Шаблонов календарей не создано</Typography>
      )}
    </FlexBox>
  )
}
