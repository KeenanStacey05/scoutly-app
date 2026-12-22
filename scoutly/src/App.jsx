import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import PlayersPage from "./pages/playersPage";
import StartPage from "./pages/startPage";
import ProfilePage from "./pages/profilePage";
import PlayerDetailsPage from "./pages/playerDetailsPage";
import AuthContextProvider from "./contexts/authContext";
import ProtectedRoutes from "./protectedRoutes";
import Header from "./components/SiteHeader";
import { Container, Typography } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import './App.css';

const theme = createTheme({
   palette: {
    primary: {
      main: "#2e7d32",
    },
    secondary: {
      main: "#ff6f00",
    },
  },
})

const App = () => {
  return (
    <ThemeProvider theme={theme}>
    <BrowserRouter>
      <AuthContextProvider>
        <Header>
          <Container component="main">
            <Typography
              component="h1"
              variant="h2"
              align="center"
              gutterBottom
              sx={{
                backgroundColor: 'gray',
                textAlign: 'center',
                color: 'white',
                padding: '20px',
                margin: '20px 0 40px 0',
                borderRadius: '4px'
              }}
            >
              scoutly
            </Typography>
          </Container>
        </Header>
        <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/players" element={< PlayersPage />} />
            <Route path="/players/:id" element={< PlayerDetailsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthContextProvider>
    </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
