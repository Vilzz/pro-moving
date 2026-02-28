import Typography from '@mui/material/Typography'
import { RowStack } from './components/RowStack'
import { FormInPopper } from './components/FormInPopper'
import RadioGroup from '@mui/material/RadioGroup'
import { widthVariants, cursorsList, getCursorLabel } from './static/constants'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import Box from '@mui/material/Box'
import { selectCalendarParams, setParams } from './rtk/calendarReducer'
import { useSelector, useDispatch } from 'react-redux'
import { NumberInput } from './components/NumberInput'

type CalendarParamsProps = {
  id: string
}
const CalendarParams = ({ id }: CalendarParamsProps) => {
  const dispatch = useDispatch()
  const params = useSelector(selectCalendarParams)

  const onChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target
    const types: Record<string, (val: string) => string | number> = {
      width: (val: string): number => parseInt(val),
      cursor: (val: string): string => val,
    }
    dispatch(setParams({ ...params, [name]: types[name](value) }))
  }

  const quantityChange = (value: number | null) => {
    if (value) {
      dispatch(setParams({ ...params, quantity: value }))
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h5'>{id} Общие параметры календаря</Typography>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          mt: 4,
          px: 2,
        }}
      >
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Ширина календаря
          </Typography>
          <FormInPopper placement='top' valueLabel={`${params.width} мм`}>
            <RadioGroup name='width' value={params.width} onChange={onChange} row>
              {widthVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={`${elem} мм`}
                  key={elem}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Тип курсора
          </Typography>
          <FormInPopper placement='top' valueLabel={getCursorLabel(params.cursor)}>
            <RadioGroup name='cursor' value={params.cursor} onChange={onChange} row>
              {cursorsList.map(({ cursorId, cursorLabel }) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={cursorId}
                  control={<Radio size='small' />}
                  label={cursorLabel}
                  key={cursorId}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Количество
          </Typography>
          <FormInPopper placement='top' valueLabel={`${params.quantity} шт`}>
            <NumberInput
              name='qty'
              labelId='qty-label'
              value={params.quantity}
              onChange={quantityChange}
              min={100}
              step={10}
            />
          </FormInPopper>
        </RowStack>
        {/* <RowStack>
          <Typography variant='subtitle2'>Количество соединительных пружин</Typography>
          <Typography variant='subtitle2' sx={{ pr: 2, pb: 1 }}>
            {params.springs}
          </Typography>
        </RowStack> */}
      </Box>
    </Box>
  )
}

export default CalendarParams
