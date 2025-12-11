import { empleados } from './empleadosData';

const STORAGE_KEY = 'asistencia_posada';
const CURRENT_DATE_KEY = 'current_date';

const getCurrentDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

export const checkNewDay = () => {
  const storedDate = localStorage.getItem(CURRENT_DATE_KEY);
  const currentDate = getCurrentDate();
  
  localStorage.removeItem(STORAGE_KEY);
  localStorage.setItem(CURRENT_DATE_KEY, currentDate);
  return true;
};

export const getAsistenciaDelDia = () => {
  const asistenciaStr = localStorage.getItem(STORAGE_KEY);
  return asistenciaStr ? JSON.parse(asistenciaStr) : [];
};

export const registrarAsistencia = (empleado) => {
  const asistencia = getAsistenciaDelDia();
  const fecha = new Date();
  
  // Verificar si ya tiene asistencia
  const existe = asistencia.find(a => a.numEmpleado === empleado.numEmpleado);
  
  if (existe) {
    return { success: false, message: 'Este empleado ya registró asistencia' };
  }
  
  const nuevaAsistencia = {
    ...empleado,
    fecha: fecha.toISOString(),
    hora: fecha.toLocaleTimeString(),
    timestamp: fecha.getTime()
  };
  
  asistencia.push(nuevaAsistencia);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(asistencia));
  
  return { 
    success: true, 
    message: `Asistencia registrada para ${empleado.nombre}` 
  };
};

export const eliminarAsistencia = (numEmpleado) => {
  const asistencia = getAsistenciaDelDia();
  const nuevaAsistencia = asistencia.filter(a => a.numEmpleado !== numEmpleado);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevaAsistencia));
  return nuevaAsistencia;
};

export const getEstadisticas = () => {
  const asistencia = getAsistenciaDelDia();
  const totalEmpleados = empleados.length;
  const asistieron = asistencia.length;
  const noAsistieron = totalEmpleados - asistieron;
  const porcentaje = totalEmpleados > 0 ? (asistieron / totalEmpleados * 100).toFixed(1) : 0;
  
  return {
    totalEmpleados,
    asistieron,
    noAsistieron,
    porcentaje
  };
};