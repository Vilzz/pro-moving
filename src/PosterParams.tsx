import { RowStack } from './components/RowStack'
import { FormInPopper } from './components/FormInPopper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { selectCalendarPoster, setPoster } from './rtk/calendarReducer'
import { useSelector, useDispatch } from 'react-redux'
import RadioGroup from '@mui/material/RadioGroup'
import {
  basePaperTypes,
  booleanVariants,
  colorVariants,
  posterHeightVariants,
} from './static/constants'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import { getBasePaperLabel } from './static/getPaperLabel'

type PosterParamsProps = {
  id: string
}
const PosterParams = ({ id }: PosterParamsProps) => {
  const dispatch = useDispatch()
  const poster = useSelector(selectCalendarPoster)
  const onChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target
    const types: Record<string, (val: string) => string | number | boolean> = {
      paperType: (val: string): string => val,
      height: (val: string): number => parseInt(val),
      colors: (val: string): number => parseInt(val),
      lamination: (val: string): boolean => val === 'true',
      uf: (val: string): boolean => val === 'true',
      pikkolo: (val: string): boolean => val === 'true',
    }
    dispatch(setPoster({ ...poster, [name]: types[name](value) }))
  }
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h5'>{id} Параметры постера</Typography>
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
            Высота постера
          </Typography>
          <FormInPopper placement='top' valueLabel={`${poster.height} мм`}>
            <RadioGroup
              value={poster.height}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='height'
            >
              {posterHeightVariants.map((elem) => (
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
            Тип бумаги
          </Typography>
          <FormInPopper placement='top' valueLabel={getBasePaperLabel(poster.paperType)}>
            <RadioGroup
              value={poster.paperType}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='paperType'
            >
              {basePaperTypes.map(({ value, label }) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={value}
                  control={<Radio size='small' />}
                  label={label}
                  key={value}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Количество цветов
          </Typography>
          <FormInPopper placement='top' valueLabel={`${poster.colors}+0`}>
            <RadioGroup
              value={poster.colors}
              onChange={onChange}
              row
              aria-labelledby='colors-group-label'
              name='colors'
            >
              {colorVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={`${elem}+0`}
                  key={elem}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Ламинация
          </Typography>
          <FormInPopper placement='top' valueLabel={poster.lamination ? 'Да' : 'Нет'}>
            <RadioGroup
              value={poster.lamination}
              onChange={onChange}
              row
              aria-labelledby='lamination-label'
              name='lamination'
            >
              {booleanVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={elem ? 'Да' : 'Нет'}
                  key={`lamination${elem}`}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            УФ Лак
          </Typography>
          <FormInPopper placement='top' valueLabel={poster.uf ? 'Да' : 'Нет'}>
            <RadioGroup
              value={poster.uf}
              onChange={onChange}
              row
              aria-labelledby='uf-label'
              name='uf'
            >
              {booleanVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={elem ? 'Да' : 'Нет'}
                  key={`uf${elem}`}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Пикколо
          </Typography>
          <FormInPopper placement='top' valueLabel={poster.pikkolo ? 'Да' : 'Нет'}>
            <RadioGroup
              value={poster.pikkolo}
              onChange={onChange}
              row
              aria-labelledby='pikkolo-label'
              name='pikkolo'
            >
              {booleanVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={elem ? 'Да' : 'Нет'}
                  key={`pikkolo${elem}`}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
      </Box>
    </Box>
  )
}

export default PosterParams
