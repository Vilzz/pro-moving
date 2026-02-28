import { useSelector, useDispatch } from 'react-redux'
import { setTheme } from './rtk/themeReducer'
import type { RootState, AppDispatch } from './rtk/store'
import { NavLink } from 'react-router'
import IconButton from '@mui/material/IconButton'
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined'
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined'
import CalcIcon from '@mui/icons-material/Calculate'
import HomeIcon from '@mui/icons-material/Home'
import CalendarIcon from '@mui/icons-material/CalendarMonth'
import HogIcon from '@mui/icons-material/Settings'
import Stack from '@mui/material/Stack'
import { styled, useTheme } from '@mui/material'
import Typography from '@mui/material/Typography'

const HeaderBox = styled('header')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingLeft: '20px',
  paddingRight: '20px',
  borderRadius: '5px',
  backgroundColor: theme.palette.primary.main,
}))

export const Header = () => {
  const theme = useTheme()
  const dispatch = useDispatch<AppDispatch>()
  const mode = useSelector((state: RootState) => state.theme.mode)

  const isActiveLink = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : '')
  return (
    <HeaderBox>
      <Typography variant='h5' color={theme.palette.primary.contrastText}>
        ПРО-ДВИЖЕНИЕ
      </Typography>
      <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Stack direction='row' alignItems='center' gap={0}>
          <IconButton
            sx={{
              display: mode === 'dark' ? 'block' : 'none',
              color: theme.palette.primary.contrastText,
            }}
            aria-label='light mode'
            onClick={() => dispatch(setTheme('light'))}
          >
            <LightModeOutlinedIcon fontSize='small' />
          </IconButton>
          <IconButton
            sx={{
              display: mode === 'light' ? 'block' : 'none',
              color: theme.palette.primary.contrastText,
            }}
            aria-label='dark mode'
            onClick={() => dispatch(setTheme('dark'))}
          >
            <DarkModeOutlinedIcon fontSize='small' />
          </IconButton>
        </Stack>
        <NavLink to='/' className={isActiveLink}>
          <HomeIcon fontSize='small' />
          Главная
        </NavLink>
        <NavLink to='/calc' className={isActiveLink}>
          <CalcIcon fontSize='small' />
          Калькулятор
        </NavLink>
        <NavLink to='/calendar' className={isActiveLink}>
          <CalendarIcon fontSize='small' />
          Календарь
        </NavLink>
        <NavLink to='/settings' className={isActiveLink}>
          <HogIcon fontSize='small' />
          Настройки
        </NavLink>
      </nav>
    </HeaderBox>
  )
}
