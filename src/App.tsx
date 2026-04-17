import { CssBaseline, Container, Typography } from '@mui/material'

function App() {
  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg">
        <Typography variant="h4" component="h1" sx={{ mt: 4 }}>
          BoardGameShelf
        </Typography>
      </Container>
    </>
  )
}

export default App
