import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Header from './components/Header';
import BusquedaEmpleado from './components/BusquedaEmpleado';
import Dashboard from './components/Dashboard';
import ListaAsistencia from './components/ListaAsistencia';
import { getAsistenciaDelDia } from './utils/storage';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#19b51cff',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  const [asistenciaHoy, setAsistenciaHoy] = useState([]);

  useEffect(() => {
    const asistencia = getAsistenciaDelDia();
    setAsistenciaHoy(asistencia);
  }, []);

  const actualizarAsistencia = () => {
    setAsistenciaHoy(getAsistenciaDelDia());
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <Box component="main" sx={{ flexGrow: 1, p: { xs: 1, sm: 2, md: 3 } }}>
            <Routes>
              <Route path="/" element={
                <BusquedaEmpleado 
                  onAsistenciaRegistrada={actualizarAsistencia} 
                />
              } />
              <Route path="/dashboard" element={
                <Dashboard 
                  asistenciaHoy={asistenciaHoy} 
                  actualizarAsistencia={actualizarAsistencia}
                />
              } />
              <Route path="/lista" element={
                <ListaAsistencia 
                  asistenciaHoy={asistenciaHoy}
                  actualizarAsistencia={actualizarAsistencia}
                />
              } />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;