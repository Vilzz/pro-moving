import Container from '@mui/material/Container'
import { type ReactNode } from 'react'

import { Header } from './Header'
import { Box, Stack } from '@mui/material'
import { Footer } from './Footer'

type LayoutProps = {
  children: ReactNode
}
export const Layout = ({ children }: LayoutProps) => {
  return (
    <Container sx={{ height: '100vh', paddingTop: '5px', paddingBottom: '5px' }} maxWidth='wide'>
      <Stack sx={{ justifyContent: 'space-between', height: '100%', gap: '5px' }}>
        <Header />
        <Box component='section' sx={{ height: '100%' }}>
          {children}
        </Box>
        <Footer />
      </Stack>
    </Container>
  )
}
