import { createTheme, type Components, type Theme } from '@mui/material/styles'
import type { TextFieldProps } from '@mui/material/TextField'
import type { ButtonProps } from '@mui/material/Button'

const components = {
  MuiTextField: {
    styleOverrides: {
      root: ({ ownerState }: { ownerState: TextFieldProps }) => ({
        ...(ownerState.size === 'small' && {
          '& .MuiOutlinedInput-root': {
            fontSize: '0.85rem',
            minHeight: 40,
            padding: '2px 6px',
            '& .MuiInputBase-input': {
              padding: '4px 8px',
              fontSize: '0.85rem',
            },
          },
        }),

        ...(ownerState.size === 'medium' && {
          '& .MuiOutlinedInput-root': {
            fontSize: '1rem',
            minHeight: 52,
            padding: '4px 10px',
            '& .MuiInputBase-input': {
              padding: '6px 12px',
              fontSize: '1rem',
            },
          },
        }),
        ...(ownerState.size === 'xsmall' && {
          '& .MuiOutlinedInput-root': {
            fontSize: '0.7rem',
            padding: '2px 4px', // внутренние отступы контейнера
            minHeight: 24, // общая высота поля
            '& .MuiInputBase-input': {
              padding: '2px 4px', // текстовое поле
              fontSize: '0.7rem',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: '0.7rem',
            transform: 'translate(13px, 1px) scale(1)',
            '&.MuiInputLabel-shrink': {
              transform: 'translate(13px, -7px) scale(0.85)', // позиция при фокусе
            },
          },
        }),
      }),
    },
  } satisfies Components<Theme>['MuiTextField'],
  MuiButton: {
    styleOverrides: {
      root: ({ ownerState }: { ownerState: ButtonProps }) => {
        return {
          ...(ownerState.size === 'xsmall' &&
            ownerState.variant === 'contained' && {
              fontSize: '0.65rem',
              minWidth: '40px',
              borderRadius: 6,
              lineHeight: '1',
              padding: '3px 10px',
            }),
          ...(ownerState.size === 'small' && {
            fontSize: '0.75rem',
            padding: '4px 10px',
          }),
          ...(ownerState.size === 'medium' && {
            fontSize: '0.875rem',
            padding: '6px 16px',
          }),
          ...(ownerState.size === 'large' && {
            fontSize: '1rem',
            padding: '8px 20px',
          }),
        }
      },
    },
  } satisfies Components<Theme>['MuiButton'],
}
const breakpoints = {
  colorSchemes: {
    dark: true,
  },
  values: {
    mobile: 0,
    tablet: 640,
    laptop: 1024,
    desktop: 1280,
    wide: 1600,
  },
}
const primary = {
  light: '#36cce0ff',
  main: '#1c6e79ff',
  dark: '#125058ff',
  contrastText: '#ffffffff',
}
export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      paper: '#3d3f3fff',
      default: '#272727ff',
    },
    primary,
  },
  breakpoints,
  components,
})
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      paper: '#ecececff',
      default: '#dadadaff',
    },
    primary,
  },
  breakpoints,
  components,
})
