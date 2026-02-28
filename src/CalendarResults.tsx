import Box from '@mui/material/Box'
import { selectCalendar } from './rtk/calendarReducer'
import { useSelector } from 'react-redux'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { getBasePaperLabel, getBlockPaperLabel } from './static/getPaperLabel'
import { Fragment } from 'react/jsx-runtime'

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.caption,
  paddingLeft: theme.spacing(1),
  paddingRight: theme.spacing(1),
  paddingTop: theme.spacing(0.2),
  paddingBottom: theme.spacing(0.2),
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderRadius: '0.5rem',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}))

const CalendarResults = () => {
  const { params, poster, blocks } = useSelector(selectCalendar)
  const paramsData = [
    { id: '1', title: 'Наименование', value: params.title },
    { id: '2', title: 'Общий тираж', value: params.quantity },
    { id: '3', title: 'Ширина', value: `${params.width} мм` },
    { id: '4', title: 'Тип курсора', value: params.cursor },
    { id: '5', title: 'Кол-во пружин', value: params.springs },
  ]
  const posterData = [
    { id: '1', title: 'Высота постера', value: `${poster.height} мм` },
    { id: '2', title: 'Тип бумаги', value: getBasePaperLabel(poster.paperType) },
    { id: '3', title: 'Количество цветов', value: `${poster.colors}+0` },
    { id: '4', title: 'Ламинация', value: poster.lamination ? 'Да' : 'Нет' },
    { id: '5', title: 'Пикколо', value: poster.pikkolo ? 'Да' : 'Нет' },
    { id: '6', title: 'УФ лак', value: poster.uf ? 'Да' : 'Нет' },
  ]
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        px: 4,
        py: 2,
        width: '100%',
        gap: 1,
        maxHeight: '87vh',
        overflowY: 'auto',
      }}
    >
      <Typography variant='subtitle2' color='info' sx={{ width: '100%' }} textAlign='left'>
        Общие параметры
      </Typography>
      <Stack spacing={0.5} sx={{ width: '100%' }}>
        {paramsData.map(({ id, title, value }) => (
          <Item key={id}>
            <Typography variant='caption'>{title}</Typography>
            <Typography variant='caption'>{value}</Typography>
          </Item>
        ))}
      </Stack>
      <Typography variant='subtitle2' color='info' sx={{ width: '100%' }} textAlign='left'>
        Параметры постера
      </Typography>
      <Stack spacing={0.5} sx={{ width: '100%' }}>
        {posterData.map(({ id, title, value }) => (
          <Item key={id}>
            <Typography variant='caption'>{title}</Typography>
            <Typography variant='caption'>{value}</Typography>
          </Item>
        ))}
      </Stack>
      {blocks.map(({ base, block }, idx) => (
        <Fragment key={idx}>
          <Typography variant='subtitle2' color='info' sx={{ width: '100%' }} textAlign='left'>
            Параметры календарного блока {idx + 1}
          </Typography>
          <Typography color='warning' component={'p'} sx={{ fontSize: '0.7rem', width: '100%' }}>
            Подложка
          </Typography>
          <Stack spacing={0.5} sx={{ width: '100%' }}>
            <Item>
              <Typography variant='caption'>Высота подложки</Typography>{' '}
              <Typography variant='caption'>{base.height} мм</Typography>
            </Item>
            <Item>
              <Typography variant='caption'>Тип бумаги </Typography>{' '}
              <Typography variant='caption'>{getBasePaperLabel(base.paperType)}</Typography>
            </Item>
            <Item>
              <Typography variant='caption'>Количество цветов</Typography>{' '}
              <Typography variant='caption'>{base.colors}+0</Typography>
            </Item>
            <Item>
              <Typography variant='caption'>Рекламный блок</Typography>{' '}
              <Typography variant='caption'>{base.withAd ? 'Да' : 'Нет'}</Typography>
            </Item>
            {base.withAd && (
              <Stack spacing={1}>
                <Stack spacing={0.5}>
                  <Item>
                    <Typography variant='caption'>Высота рекламного блока</Typography>{' '}
                    <Typography variant='caption'>{base.adHeight} мм</Typography>
                  </Item>
                  <Item>
                    <Typography variant='caption'>Ширина рекламного блока</Typography>{' '}
                    <Typography variant='caption'>{base.adWidth} мм</Typography>
                  </Item>
                  <Item>
                    <Typography variant='caption'>Ламинация</Typography>{' '}
                    <Typography variant='caption'>{base.lamination ? 'Да' : 'Нет'}</Typography>
                  </Item>
                  <Item>
                    <Typography variant='caption'>УФ лак</Typography>{' '}
                    <Typography variant='caption'>{base.uf ? 'Да' : 'Нет'}</Typography>
                  </Item>
                </Stack>
              </Stack>
            )}
            <Typography color='warning' component={'p'} sx={{ fontSize: '0.7rem', width: '100%' }}>
              Календарный блок
            </Typography>
            <Stack spacing={0.5}>
              <Item>
                <Typography variant='caption'>Тип бумаги </Typography>{' '}
                <Typography variant='caption'>{getBlockPaperLabel(block.paperType)}</Typography>
              </Item>
              <Item>
                <Typography variant='caption'>Ширина календарного блока</Typography>{' '}
                <Typography variant='caption'>{block.width} мм</Typography>
              </Item>
              <Item>
                <Typography variant='caption'>Высота календарного блока</Typography>{' '}
                <Typography variant='caption'>{block.height} мм</Typography>
              </Item>
            </Stack>
          </Stack>
        </Fragment>
      ))}
    </Box>
  )
}

export default CalendarResults
