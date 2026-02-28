import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

export const Footer = () => {
  return (
    <Grid
      container
      direction='row'
      justifyContent='center'
      alignItems='center'
      sx={{
        backgroundImage:
          'linear-gradient( 95deg, rgb(61,63,63) 20%,rgb(10, 94, 107) 50%,rgb(61,63,63) 80%)',
      }}
      component='footer'
    >
      <Typography variant='h6'>ПРО-ДВИЖЕНИЕ</Typography>
    </Grid>
  )
}
