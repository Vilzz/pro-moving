import { useState, type ReactElement, type ReactNode } from 'react'
import { PopperWrapper } from './Styled'
import Popper, { type PopperPlacementType } from '@mui/material/Popper'
import ClickAwayListener from '@mui/material/ClickAwayListener'
import Tooltip from '@mui/material/Tooltip'
import IconButton from '@mui/material/IconButton'
import EditIcon from '@mui/icons-material/EditNoteOutlined'
import HighlightOffOutlinedIcon from '@mui/icons-material/HighlightOffOutlined'
import Typography from '@mui/material/Typography'
import { Div } from './Div'

type FormInPopperProps = {
  placement?: PopperPlacementType
  children: ReactElement | ReactNode
  valueLabel: string
  closeButton?: boolean
  icon?: ReactElement
  tooltipTitle?: string
}

export const FormInPopper = ({
  children,
  valueLabel,
  icon = <EditIcon />,
  placement = 'auto',
  tooltipTitle = 'Изменить',
  closeButton = true,
}: FormInPopperProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const handleClick = (evt: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : evt.currentTarget)
  }
  return (
    <Div>
      <Typography variant='subtitle2' component='p'>
        {valueLabel}
      </Typography>
      <Tooltip title={tooltipTitle} placement='right'>
        <IconButton color='warning' size='small' onClick={handleClick}>
          {icon}
        </IconButton>
      </Tooltip>
      <Popper
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        placement={placement}
        disablePortal={false}
      >
        <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
          <PopperWrapper>
            {children}
            {closeButton && (
              <Tooltip title='Закрыть' placement='right'>
                <IconButton size='small' color='error' onClick={() => setAnchorEl(null)}>
                  <HighlightOffOutlinedIcon fontSize='small' />
                </IconButton>
              </Tooltip>
            )}
          </PopperWrapper>
        </ClickAwayListener>
      </Popper>
    </Div>
  )
}
