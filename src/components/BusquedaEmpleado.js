import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  Grid,
  Paper,
  InputAdornment,
  Divider,
  CircularProgress
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonIcon from '@mui/icons-material/Person';
import BadgeIcon from '@mui/icons-material/Badge';
import Swal from "sweetalert2";
import { empleados } from '../utils/empleadosData';
import { registrarAsistencia } from '../utils/storage';

const BusquedaEmpleado = ({ onAsistenciaRegistrada }) => {
  const [busqueda, setBusqueda] = useState('');
  const [empleadoEncontrado, setEmpleadoEncontrado] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const buscarEmpleado = () => {
    setError('');
    setEmpleadoEncontrado(null);
    setMensaje('');
    
    if (!busqueda.trim()) {
      setError('Por favor ingresa un número o nombre');
      return;
    }

    const empleado = empleados.find(emp => 
      emp.numEmpleado === busqueda.trim() || 
      emp.nombre.toLowerCase().includes(busqueda.toLowerCase())
    );

    if (empleado) {
      setEmpleadoEncontrado(empleado);
      setMensaje('');
    } else {
      setError('Empleado no encontrado. Verifica el número o nombre.');
      Swal.fire({
        position: "center",
        icon: "error",
        title: "Empleado no encontrado.",
        showConfirmButton: false,
        timer: 2000
      });
    }
  };

  const registrar = () => {
    if (!empleadoEncontrado) return;
    
    setLoading(true);
    
    // Simular delay para mejor UX
    setTimeout(() => {
      const resultado = registrarAsistencia(empleadoEncontrado);
      
      if (resultado.success) {
        setMensaje(resultado.message);
        setEmpleadoEncontrado(null);
        setBusqueda('');
        onAsistenciaRegistrada();
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Registrado con exito",
          showConfirmButton: false,
          timer: 2000
        });
      } else {
        setError(resultado.message);
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Este empleado ya fue registrado",
          showConfirmButton: false,
          timer: 2000
        });
      }
      
      setLoading(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      buscarEmpleado();
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" gutterBottom sx={{ 
        fontWeight: 'bold', 
        color: 'primary.main',
        textAlign: 'center',
        mb: 3
      }}>
        📋 Control de Asistencia - Posada
      </Typography>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <SearchIcon /> Buscar Empleado
        </Typography>
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={8}>
            <TextField
              fullWidth
              label="Número de empleado o nombre"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ej: 31497 o 'HERNANDEZ LAGOS'"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <BadgeIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="contained"
              onClick={buscarEmpleado}
              size="large"
            >
              Buscar
            </Button>
          </Grid>
        </Grid>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        {mensaje && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {mensaje}
          </Alert>
        )}
      </Paper>

      {empleadoEncontrado && (
        <Card elevation={3} sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ 
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}>
              <PersonIcon /> Empleado Encontrado
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Número de Empleado:
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {empleadoEncontrado.numEmpleado}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Nombre:
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {empleadoEncontrado.nombre}
                </Typography>
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary" paragraph>
                ¿Confirmar asistencia de este empleado?
              </Typography>
              
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={registrar}
                disabled={loading}
                sx={{ minWidth: 200 }}
              >
                {loading ? (
                  <>
                    <CircularProgress size={24} sx={{ mr: 1 }} />
                    Procesando...
                  </>
                ) : (
                  '✅ Confirmar Asistencia'
                )}
              </Button>
              
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => {
                  setEmpleadoEncontrado(null);
                  setBusqueda('');
                }}
                sx={{ ml: 2, minWidth: 120 }}
              >
                Cancelar
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      <Paper elevation={2} sx={{ p: 2, mt: 3, bgcolor: 'action.hover' }}>
        <Typography variant="body2" color="text.secondary">
          💡 <strong>Instrucciones:</strong> 
          <br />1. Ingresa el número de empleado o nombre completo
          <br />2. Verifica que los datos sean correctos
          <br />3. Confirma la asistencia
          <br />4. Cada empleado solo puede registrar asistencia una vez al día
        </Typography>
      </Paper>
    </Box>
  );
};

export default BusquedaEmpleado;