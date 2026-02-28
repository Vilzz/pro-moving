import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { RowStack } from './components/RowStack'
import { FormInPopper } from './components/FormInPopper'
import { getBasePaperLabel, getBlockPaperLabel } from './static/getPaperLabel'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import {
  basePaperTypes,
  blockPaperTypes,
  booleanVariants,
  colorVariants,
  heightVariants,
  widthVariants,
} from './static/constants'
import { selectBlockByIndex, updateBlock } from './rtk/calendarReducer'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './rtk/store'
import type { CalendarBlockType } from './rtk/types'
import Button from '@mui/material/Button'
import { NumberInput } from './components/NumberInput'

type CalendarBlockParamsProps = {
  id: string
}
const CalendarBlockParams = ({ id }: CalendarBlockParamsProps) => {
  const dispatch = useDispatch()
  const block = useSelector((state: RootState) => selectBlockByIndex(state, parseInt(id) - 3)) //отсчет календарных блоков начат с 3ки

  const onChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = evt.target
    const types: Record<string, (val: string) => string | number | boolean> = {
      paperType: (val: string): string => val,
      width: (val: string): number => parseInt(val),
      height: (val: string): number => parseInt(val),
      colors: (val: string): number => parseInt(val),
      lamination: (val: string): boolean => val === 'true',
      uf: (val: string): boolean => val === 'true',
    }
    const [blockProp, blockName] = name.split('.')
    const newBlock = {
      ...block,
      [blockProp]: {
        ...block[blockProp as keyof CalendarBlockType],
        [blockName]: types[blockName](value),
      },
    }
    dispatch(updateBlock(newBlock))
  }
  const withAdClick = () => {
    dispatch(
      updateBlock({
        ...block,
        base: { ...block.base, withAd: !block.base.withAd },
      }),
    )
  }
  const numberValueChange = (value: number | null, name: string) => {
    if (value) {
      dispatch(
        updateBlock({
          ...block,
          base: { ...block.base, [name]: value },
        }),
      )
    }
  }
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h5'>{id} Параметры календарного блока</Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 2,
          mt: 2,
          px: 2,
        }}
      >
        <Typography variant='overline' color='info'>
          Подложка блока
        </Typography>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Основа подложки блока
          </Typography>
          <FormInPopper placement='top' valueLabel={getBasePaperLabel(block.base.paperType)}>
            <RadioGroup
              value={block.base.paperType}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='base.paperType'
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
            Высота подложки календарного блока
          </Typography>
          <FormInPopper placement='top' valueLabel={`${block.base.height} мм`}>
            <RadioGroup
              value={block.base.height}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='base.height'
            >
              {heightVariants.map((elem) => (
                <FormControlLabel
                  labelPlacement='start'
                  value={elem}
                  control={<Radio size='small' />}
                  label={`${elem} мм`}
                  key={`height${elem}`}
                />
              ))}
            </RadioGroup>
          </FormInPopper>
        </RowStack>
        <RowStack>
          <Typography variant='subtitle2'>Рекламный блок</Typography>
          <Button variant='contained' size='xsmall' sx={{ mb: 1, py: 0.8 }} onClick={withAdClick}>
            {block.base.withAd ? 'Убрать' : 'Добавить'}
          </Button>
        </RowStack>
        {block.base.withAd && (
          <>
            <RowStack>
              <Typography variant='subtitle2' component='p'>
                Высота рекламного блока
              </Typography>
              <FormInPopper placement='top' valueLabel={`${block.base.adHeight} мм`}>
                <NumberInput
                  name='adHeight'
                  labelId='adHeight-label'
                  value={block.base.adHeight}
                  onChange={numberValueChange}
                  min={10}
                  step={10}
                />
              </FormInPopper>
            </RowStack>
            <RowStack>
              <Typography variant='subtitle2' component='p'>
                Ширина рекламного блока
              </Typography>
              <FormInPopper placement='top' valueLabel={`${block.base.adWidth} мм`}>
                <NumberInput
                  name='adWidth'
                  labelId='adWidth-label'
                  value={block.base.adWidth}
                  onChange={numberValueChange}
                  min={10}
                  step={10}
                />
              </FormInPopper>
            </RowStack>
            <RowStack>
              <Typography variant='subtitle2' component='p'>
                Ламинация
              </Typography>
              <FormInPopper placement='top' valueLabel={block.base.lamination ? 'Да' : 'Нет'}>
                <RadioGroup
                  value={block.base.lamination}
                  onChange={onChange}
                  row
                  aria-labelledby='lamination-label'
                  name='base.lamination'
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
                Уф лак
              </Typography>
              <FormInPopper placement='top' valueLabel={block.base.uf ? 'Да' : 'Нет'}>
                <RadioGroup
                  value={block.base.uf}
                  onChange={onChange}
                  row
                  aria-labelledby='lamination-label'
                  name='base.uf'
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
                Количество цветов
              </Typography>
              <FormInPopper placement='top' valueLabel={`${block.base.colors}+0`}>
                <RadioGroup
                  value={block.base.colors}
                  onChange={onChange}
                  row
                  aria-labelledby='colors-group-label'
                  name='base.colors'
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
          </>
        )}
        <Typography variant='overline' color='info'>
          Календарный блок
        </Typography>
        <RowStack>
          <Typography variant='subtitle2' component='p'>
            Тип бумаги
          </Typography>
          <FormInPopper placement='top' valueLabel={getBlockPaperLabel(block.block.paperType)}>
            <RadioGroup
              value={block.block.paperType}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='block.paperType'
            >
              {blockPaperTypes.map(({ value, label }) => (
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
            Ширина блока
          </Typography>
          <FormInPopper placement='top' valueLabel={`${block.block.width} мм`}>
            <RadioGroup
              value={block.block.width}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='block.width'
            >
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
            Высота блока
          </Typography>
          <FormInPopper placement='top' valueLabel={`${block.block.height} мм`}>
            <RadioGroup
              value={block.block.height}
              onChange={onChange}
              row
              aria-labelledby='format-group-label'
              name='block.height'
            >
              {heightVariants.map((elem) => (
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
      </Box>
    </Box>
  )
}

export default CalendarBlockParams
