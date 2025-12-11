import React, { useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Grid,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert
} from '@mui/material';
import {
  Search as SearchIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Delete as DeleteIcon,
  FilterList as FilterIcon,
  Print as PrintIcon,
  Download as DownloadIcon
} from '@mui/icons-material';
import { empleados } from '../utils/empleadosData';
import { eliminarAsistencia } from '../utils/storage';

const ListaAsistencia = ({ asistenciaHoy, actualizarAsistencia }) => {
  const [busqueda, setBusqueda] = useState('');
  const [filtroAsistencia, setFiltroAsistencia] = useState('todos');
  const [dialogoEliminar, setDialogoEliminar] = useState(null);

  const filtrarEmpleados = () => {
    let listaFiltrada = [...empleados].map(emp => {
      const asistio = asistenciaHoy.find(a => a.numEmpleado === emp.numEmpleado);
      return {
        ...emp,
        asistio: !!asistio,
        horaAsistencia: asistio ? asistio.hora : null
      };
    });

    // Aplicar filtro de búsqueda
    if (busqueda) {
      const termino = busqueda.toLowerCase();
      listaFiltrada = listaFiltrada.filter(emp =>
        emp.numEmpleado.includes(busqueda) ||
        emp.nombre.toLowerCase().includes(termino)
      );
    }

    // Aplicar filtro de asistencia
    if (filtroAsistencia === 'asistieron') {
      listaFiltrada = listaFiltrada.filter(emp => emp.asistio);
    } else if (filtroAsistencia === 'faltaron') {
      listaFiltrada = listaFiltrada.filter(emp => !emp.asistio);
    }

    return listaFiltrada;
  };

  const empleadosFiltrados = filtrarEmpleados();
  const totalAsistieron = asistenciaHoy.length;
  const totalFaltaron = empleados.length - totalAsistieron;

  const handleEliminarAsistencia = () => {
    if (dialogoEliminar) {
      eliminarAsistencia(dialogoEliminar.numEmpleado);
      actualizarAsistencia();
      setDialogoEliminar(null);
    }
  };

  const exportarCSV = () => {
    const headers = ['Numero de empleado', 'Apellidos', 'Nombre(s)', 'Asistencia', 'Hora'];
    const datos = empleadosFiltrados.map(emp => [
      emp.numEmpleado,
      emp.nombre,
      emp.asistio ? 'Si' : 'No',
      emp.horaAsistencia || 'N/A'
    ]);

    const csvContent = [
      headers.join(','),
      ...datos.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `asistencia_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
        📋 Lista Completa de Asistencia
      </Typography>

      {/* Filtros y búsqueda */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Buscar empleado"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<FilterIcon />}
              onClick={() => setFiltroAsistencia(
                filtroAsistencia === 'todos' ? 'asistieron' :
                filtroAsistencia === 'asistieron' ? 'faltaron' : 'todos'
              )}
            >
              {filtroAsistencia === 'todos' ? 'Todos' :
               filtroAsistencia === 'asistieron' ? 'Asistieron' : 'Faltaron'}
            </Button>
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={exportarCSV}
            >
              Exportar CSV
            </Button>
          </Grid>
        </Grid>

        {/* Resumen */}
        <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
          <Chip 
            icon={<CheckIcon />} 
            label={`Asistieron: ${totalAsistieron}`} 
            color="success" 
            variant="outlined"
          />
          <Chip 
            icon={<CancelIcon />} 
            label={`Faltaron: ${totalFaltaron}`} 
            color="error" 
            variant="outlined"
          />
          <Chip 
            label={`Total: ${empleados.length}`} 
            color="primary" 
            variant="outlined"
          />
        </Box>
      </Paper>

      {/* Tabla de empleados */}
      <TableContainer component={Paper} elevation={3}>
        <Table>
          <TableHead sx={{ bgcolor: 'primary.main' }}>
            <TableRow>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>#</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Número Empleado</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Nombre</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Asistencia</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Hora</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {empleadosFiltrados.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                  <Typography color="text.secondary">
                    No se encontraron empleados
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              empleadosFiltrados.map((empleado, index) => (
                <TableRow 
                  key={empleado.numEmpleado}
                  sx={{ 
                    '&:hover': { bgcolor: 'action.hover' },
                    bgcolor: empleado.asistio ? 'success.light' : 'background.paper'
                  }}
                >
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {empleado.numEmpleado}
                    </Typography>
                  </TableCell>
                  <TableCell>{empleado.nombre}</TableCell>
                  <TableCell>
                    {empleado.asistio ? (
                      <Chip 
                        icon={<CheckIcon />} 
                        label="Asistió" 
                        color="success" 
                        size="small"
                      />
                    ) : (
                      <Chip 
                        icon={<CancelIcon />} 
                        label="Falta" 
                        color="error" 
                        size="small"
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    {empleado.horaAsistencia || '-'}
                  </TableCell>
                  <TableCell>
                    {empleado.asistio && (
                      <Tooltip title="Eliminar asistencia">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => setDialogoEliminar(empleado)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Diálogo de confirmación para eliminar */}
      <Dialog open={!!dialogoEliminar} onClose={() => setDialogoEliminar(null)}>
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Alert severity="warning" sx={{ mb: 2 }}>
            ¿Estás seguro de que deseas eliminar la asistencia de este empleado?
          </Alert>
          {dialogoEliminar && (
            <Box>
              <Typography><strong>Empleado:</strong> {dialogoEliminar.nombre}</Typography>
              <Typography><strong>Número:</strong> {dialogoEliminar.numEmpleado}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogoEliminar(null)}>Cancelar</Button>
          <Button onClick={handleEliminarAsistencia} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ListaAsistencia;