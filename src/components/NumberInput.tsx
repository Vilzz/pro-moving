import { NumberField } from '@base-ui-components/react/number-field'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import RemoveIcon from '@mui/icons-material/Remove'
import AddIcon from '@mui/icons-material/Add'
import styles from './index.module.css'
import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'

type NumberInputProps = {
  labelId: string
  value: number | null
  onChange: (value: number | null, name: string) => void
  name: string
  min?: number
  max?: number
  step?: number
  width?: number | string
}

export const NumberInput = ({
  name,
  labelId,
  value,
  onChange,
  min,
  max,
  step,
  width = '200px',
}: NumberInputProps) => {
  const theme = useTheme()

  return (
    <Box sx={{ width }}>
      <NumberField.Root
        value={value}
        name={name}
        onValueChange={(value) => onChange(value, name)}
        className={styles.Field}
        aria-labelledby={labelId}
        min={min}
        max={max}
        step={step}
      >
        <NumberField.ScrubArea className={styles.ScrubArea}>
          <NumberField.ScrubAreaCursor className={styles.ScrubAreaCursor}>
            <KeyboardArrowUpIcon />
          </NumberField.ScrubAreaCursor>
        </NumberField.ScrubArea>

        <NumberField.Group className={styles.Group}>
          <NumberField.Decrement className={styles.Decrement}>
            <RemoveIcon />
          </NumberField.Decrement>
          <NumberField.Input
            className={styles.Input}
            style={
              theme.palette.mode === 'dark'
                ? { color: theme.palette.common.white }
                : { color: theme.palette.common.black }
            }
          />
          <NumberField.Increment className={styles.Increment}>
            <AddIcon />
          </NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    </Box>
  )
}
