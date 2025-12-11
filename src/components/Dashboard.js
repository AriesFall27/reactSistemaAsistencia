import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Paper,
  Button,
  Divider,
  LinearProgress
} from '@mui/material';
import {
  People as PeopleIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  TrendingUp as TrendingIcon,
  List as ListIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { empleados } from '../utils/empleadosData';
import { getEstadisticas } from '../utils/storage';
import { checkNewDay } from '../utils/storage';
import Swal from "sweetalert2";

const Dashboard = ({ asistenciaHoy }) => {
  const navigate = useNavigate();
  const estadisticas = getEstadisticas();
  const fechaActual = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const metricas = [
    {
      title: 'Total Empleados',
      value: estadisticas.totalEmpleados,
      icon: <PeopleIcon fontSize="large" />,
      color: '#1976d2'
    },
    {
      title: 'Asistieron',
      value: estadisticas.asistieron,
      icon: <CheckIcon fontSize="large" />,
      color: '#2e7d32'
    },
    {
      title: 'Faltaron',
      value: estadisticas.noAsistieron,
      icon: <CancelIcon fontSize="large" />,
      color: '#d32f2f'
    },
    {
      title: 'Porcentaje',
      value: `${estadisticas.porcentaje}%`,
      icon: <TrendingIcon fontSize="large" />,
      color: '#ed6c02'
    }
  ];

  const reiniciar = () => {
  Swal.fire({
    title: "¿Reiniciar asistencia?",
    text: "Se borrará toda la asistencia registrada. Esta acción no se puede deshacer.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Sí, reiniciar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      checkNewDay();
      navigate("/");
      Swal.fire({
        icon: "success",
        title: "Asistencia reiniciada",
        text: "Se han eliminado todos los registros.",
        timer: 2000,
        showConfirmButton: false
      });
    }
  });
};

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          📊 Dashboard de Asistencia
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ListIcon />}
          onClick={() => navigate('/lista')}
        >
          Ver Lista Completa
        </Button>
      </Box>

      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        {fechaActual}
      </Typography>

      {/* Métricas principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metricas.map((metrica, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card elevation={3}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Box sx={{ color: metrica.color, mb: 2 }}>
                  {metrica.icon}
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                  {metrica.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {metrica.title}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Barra de progreso */}
      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Progreso de Asistencia
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Box sx={{ width: '100%', mr: 1 }}>
            <LinearProgress 
              variant="determinate" 
              value={estadisticas.porcentaje} 
              sx={{ height: 10, borderRadius: 5 }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary">
            {estadisticas.porcentaje}%
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {estadisticas.asistieron} de {estadisticas.totalEmpleados} empleados han asistido
        </Typography>
      </Paper>

      {/* Últimos registros */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Últimas Asistencias
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {asistenciaHoy.length === 0 ? (
                <Typography color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
                  No hay asistencias registradas
                </Typography>
              ) : (
                <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                  {asistenciaHoy.slice(-5).reverse().map((asistencia, index) => (
                    <Paper
                      key={index}
                      elevation={1}
                      sx={{ p: 2, mb: 1, bgcolor: 'action.hover' }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                          <Typography variant="subtitle2">
                            {asistencia.nombre}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            #{asistencia.numEmpleado}
                          </Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          {asistencia.hora}
                        </Typography>
                      </Box>
                    </Paper>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Acciones Rápidas
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => navigate('/')}
                >
                  Registrar Nueva Asistencia
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  size="large"
                  onClick={() => navigate('/lista')}
                >
                  Ver Lista Completa
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  size="large"
                  onClick={() => window.print()}
                >
                  Imprimir Reporte
                </Button>
                <Button
                  variant="contained"
                  color='error'
                  fullWidth
                  size="large"
                  onClick={reiniciar}
                >
                  Reiniciar Asistencia
                </Button>
              </Box>
              
              <Box sx={{ mt: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
                <Typography variant="body2">
                  <strong>Nota:</strong> Los datos se almacenan localmente en el dispositivo.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;