import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  useMediaQuery,
  useTheme
} from '@mui/material';
import {
  Home as HomeIcon,
  Dashboard as DashboardIcon,
  List as ListIcon,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { getEstadisticas } from '../utils/storage';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const esMovil = useMediaQuery(theme.breakpoints.down('sm'));
  const estadisticas = getEstadisticas();

  const menuItems = [
    { label: 'Inicio', path: '/', icon: <HomeIcon /> },
    { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
    { label: 'Lista', path: '/lista', icon: <ListIcon /> },
  ];

  return (
    <AppBar position="static" elevation={1}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          🏨 Posada - Control de Asistencia
        </Typography>

        {!esMovil && (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            {menuItems.map((item) => (
              <Button
                key={item.path}
                color="inherit"
                startIcon={item.icon}
                onClick={() => navigate(item.path)}
                variant={location.pathname === item.path ? "outlined" : "text"}
                sx={{ 
                  borderRadius: 2,
                  ...(location.pathname === item.path && {
                    bgcolor: 'rgba(255,255,255,0.1)'
                  })
                }}
              >
                {item.label}
              </Button>
            ))}
            
            <Box sx={{ ml: 2, px: 2, py: 1, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                {estadisticas.asistieron}/{estadisticas.totalEmpleados}
              </Typography>
            </Box>
          </Box>
        )}

        {esMovil && (
          <IconButton color="inherit" onClick={() => {/* Aquí podrías agregar un menú móvil */}}>
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;