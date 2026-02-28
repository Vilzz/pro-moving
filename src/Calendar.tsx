import { styled } from '@mui/material/styles'
import Grid from '@mui/material/Grid'
import { addBlock, removeBlock, selectCalendarBlocks } from './rtk/calendarReducer'
import { useDispatch, useSelector } from 'react-redux'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CalendarParams from './CalendarParams'
import PosterParams from './PosterParams'
import CalendarBlockParams from './CalendarBlockParams'
import { useState, type MouseEvent } from 'react'
import IconButton from '@mui/material/IconButton'
import BlockIcon from '@mui/icons-material/Block'
import Typography from '@mui/material/Typography'
import Tooltip from '@mui/material/Tooltip'
import CalendarResults from './CalendarResults'
import AddBoxIcon from '@mui/icons-material/AddBox'

const CalendarWrapper = styled(Grid)(({ theme }) => ({
  height: '100%',
  padding: '0.5rem 0',
  backgroundColor: theme.palette.background.paper,
}))

const MainBlock = styled(Grid)(({ theme }) => ({
  padding: '0 20px',
  height: '100%',
  boxShadow: theme.shadows[5],
}))

const BorderBox = styled(Box, {
  shouldForwardProp: (prop) => !['active'].includes(prop as string),
})<{
  active?: boolean
}>(({ theme, active }) => {
  return {
    borderRadius: '3px',
    backgroundColor: active ? theme.palette.primary.main : theme.palette.grey[600],
    width: '17rem',
    padding: '0.6rem',
    cursor: 'pointer',
    color: theme.palette.primary.contrastText,
    boxShadow: active ? theme.shadows[5] : theme.shadows[2],
    '&:hover': {
      backgroundColor: active ? theme.palette.primary.main : theme.palette.grey[500],
    },
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: '1.2rem',
  }
})
const NavBox = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  maxWidth: '16.3rem',
  whiteSpace: 'nowrap',
})
const passThrowId = (id: string, name: ComponentName) => {
  const componentByType = {
    params: <CalendarParams id={id} />,
    poster: <PosterParams id={id} />,
    block: <CalendarBlockParams id={id} />,
  }
  return componentByType[name]
}
type ComponentName = 'params' | 'poster' | 'block'
type BlocksState = { id: string; name: ComponentName; title: string }

const Calendar = () => {
  const dispatch = useDispatch()
  const blocks = useSelector(selectCalendarBlocks)
  const [componentId, setComponentId] = useState<string>('1')
  const [blocksNav, setBlocksNav] = useState<BlocksState[]>([
    {
      id: '1',
      name: 'params',
      title: 'Общие параметры',
    },
    {
      id: '2',
      title: 'Параметры постера',
      name: 'poster',
    },
    {
      id: '3',
      title: 'Календарный блок',
      name: 'block',
    },
  ])

  const typeSelectClick = (evt: MouseEvent<HTMLDivElement>) => {
    setComponentId(evt.currentTarget.id)
  }
  const saveTemplateClick = () => {}

  const addBlockClick = () => {
    const newBlockNav = [...blocksNav]
    newBlockNav.push({
      id: (blocksNav.length + 1).toString(),
      title: 'Календарный блок',
      name: 'block',
    })
    setBlocksNav(newBlockNav)
    const newBlock = {
      ...blocks[0],
      block: {
        ...blocks[blocks.length - 1].block,
        blockId: blocks[blocks.length - 1].block.blockId + 1,
      },
    }
    dispatch(addBlock(newBlock))
  }

  const deleteBlockClick = (evt: MouseEvent<HTMLButtonElement>) => {
    const id = parseInt(evt.currentTarget.id)
    const blockId = id - 2

    if (blocksNav.length === id) {
      const newBlockNav = [...blocksNav].slice(0, id - 1)
      setComponentId((id - 1).toString())
      setBlocksNav(newBlockNav)
      dispatch(removeBlock(blockId))
    } else {
      const lastBlock = [...blocksNav].pop() as BlocksState
      const newBlockNav = [...blocksNav].slice(0, id - 1)
      lastBlock.id = (newBlockNav.length + 1).toString()
      newBlockNav.push(lastBlock)
      setComponentId(newBlockNav.length.toString())
      setBlocksNav(newBlockNav)
      dispatch(removeBlock(blockId))
    }
  }

  return (
    <CalendarWrapper container columnSpacing={3}>
      <Grid
        size={{ mobile: 4, laptop: 3 }}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          justifyContent: 'space-between',
          py: 8,
          px: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '0.8rem',
            p: 4,
            width: '100%',
          }}
        >
          {blocksNav.map(({ title, id }) => (
            <NavBox key={id}>
              <BorderBox id={id} onClick={typeSelectClick} active={componentId === id}>
                <Typography variant='button'>{id}</Typography>
                <Typography variant='button'>{title}</Typography>
              </BorderBox>
              <Box sx={{ width: '2rem' }}>
                {parseInt(id) > 3 && (
                  <Tooltip title='Удалить' placement='right' sx={{ maxHeight: '2rem' }}>
                    <IconButton
                      id={id}
                      aria-label='delete'
                      size='small'
                      color='error'
                      onClick={deleteBlockClick}
                    >
                      <BlockIcon fontSize='inherit' />
                    </IconButton>
                  </Tooltip>
                )}
              </Box>
            </NavBox>
          ))}
          <Button
            variant='contained'
            color='primary'
            onClick={addBlockClick}
            disabled={blocksNav.length >= 5}
            sx={{ mt: 2, ml: 3 }}
          >
            <AddBoxIcon sx={{ mr: 1 }} />
            Добавить блок
          </Button>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
          <Button variant='contained' color='primary' onClick={saveTemplateClick}>
            Сохранить шаблон
          </Button>
        </Box>
      </Grid>
      <MainBlock size={{ mobile: 8, laptop: 4.5 }}>
        {passThrowId(componentId, blocksNav.filter(({ id }) => id === componentId)[0].name)}
      </MainBlock>
      <Grid size={{ mobile: 0, laptop: 4.5 }}>
        <CalendarResults />
      </Grid>
    </CalendarWrapper>
  )
}

export default Calendar
