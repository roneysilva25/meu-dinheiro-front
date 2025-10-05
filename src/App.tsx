import { Grid, GridItem } from "@chakra-ui/react"
import { Provider } from "./components/ui/provider"
import { Header } from "./components/ui/Header"
import { Sidebar } from "./components/ui/Sidebar"
import { Router } from "./router"
import { ThemeProvider } from "@mui/material"
import getTheme from "./themes/mui-theme"

function App() {
  const theme = getTheme()

  return (
    <Provider>
      <ThemeProvider theme={theme}>
        <Grid
          h={"100vh"}
          templateRows={"repeat(12, 1fr)"}
          templateColumns={"repeat(12, 1fr)"}
        >
          <GridItem colSpan={12} rowSpan={1}>
            <Header />
          </GridItem>

          <GridItem overflowY={"scroll"} colSpan={1} rowSpan={11}>
            <Sidebar />
          </GridItem>

          <GridItem overflowY={"scroll"} py={10} colSpan={10} rowSpan={11}>
            <Router />
          </GridItem>
        </Grid>
      </ThemeProvider>
      
    </Provider>
  )
}

export default App
