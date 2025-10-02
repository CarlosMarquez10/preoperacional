// Variables globales
const modalPersonal = document.getElementById('modalPersonal');
const closePersonalBtn = document.querySelector('.close-personal');
const formPersonal = document.getElementById('formPersonal');
const btnBuscar = document.getElementById('btnBuscar');
const btnGuardar = document.getElementById('btnGuardar');
const btnActualizar = document.getElementById('btnActualizar');
const btnEliminar = document.getElementById('btnEliminar');
const btnLimpiar = document.getElementById('btnLimpiar');
const cedulaSearch = document.getElementById('cedulaSearch');

// URLs de API (ajusta según tu estructura de backend)
const API_URL = 'https://74pbcspn-3017.use2.devtunnels.ms/api/personal';

// Referencia al indicador de carga
const loadingIndicator = document.getElementById('loadingIndicator');

// Función para mostrar el indicador de carga
function mostrarLoading() {
  loadingIndicator.style.display = 'flex';
}

// Función para ocultar el indicador de carga
function ocultarLoading() {
  loadingIndicator.style.display = 'none';
}

// Función para abrir el modal
function abrirModalPersonal() {
  modalPersonal.style.display = 'block';
  limpiarFormulario();
}

// Función para cerrar el modal
function cerrarModalPersonal() {
  modalPersonal.style.display = 'none';
}

// Función para buscar personal por cédula
async function buscarPersonalPorCedula() {
  const cedula = cedulaSearch.value.trim();
  
  if (!cedula) {
    alert('Por favor, ingrese una cédula para buscar');
    return;
  }
  
  try {
    mostrarLoading(); // Mostrar loading
    
    const response = await fetch(`${API_URL}/${cedula}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        alert('No se encontró personal con esa cédula');
        return;
      }
      throw new Error('Error en la solicitud');
    }
    
    const data = await response.json();
    cargarDatosEnFormulario(data);
    
  } catch (error) {
    console.error('Error al buscar personal:', error);
    alert('Ocurrió un error al buscar el personal');
  } finally {
    ocultarLoading(); // Ocultar loading al terminar
  }
}

// Función para cargar datos en el formulario
function cargarDatosEnFormulario(personal) {
  document.getElementById('cedula').value = personal.Cedula;
  document.getElementById('nombres').value = personal.Nombres;
  
  // Seleccionar opciones correctas para los campos select
  seleccionarOpcion('area', personal.Area);
  seleccionarOpcion('estado', personal.Estado);
  seleccionarOpcion('sede', personal.Sede);
  seleccionarOpcion('cargo', personal.Cargo);
  
  document.getElementById('estadoOperario').value = personal.EstadoOperario;
  document.getElementById('fechaHabilitacion').value = formatearFecha(personal.FechaHabilitacion);
  document.getElementById('habilitado').value = personal.Habilitado.toString();
  
  // Habilitar botones de actualizar y eliminar
  btnActualizar.disabled = false;
  btnEliminar.disabled = false;
  btnGuardar.disabled = true;
  
  // Deshabilitar el campo de cédula para evitar cambios
  document.getElementById('cedula').readOnly = true;
}

// Función auxiliar para seleccionar opciones en selectores
function seleccionarOpcion(selectId, valor) {
  const select = document.getElementById(selectId);
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].value === valor) {
      select.selectedIndex = i;
      break;
    }
  }
}

// Función para formatear fecha (yyyy-MM-dd)
function formatearFecha(fechaString) {
  if (!fechaString) return '';
  
  const fecha = new Date(fechaString);
  const year = fecha.getFullYear();
  const month = String(fecha.getMonth() + 1).padStart(2, '0');
  const day = String(fecha.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
}

// Función para limpiar el formulario
function limpiarFormulario() {
  formPersonal.reset();
  document.getElementById('cedula').readOnly = false;
  
  btnActualizar.disabled = true;
  btnEliminar.disabled = true;
  btnGuardar.disabled = false;
}

// Función para obtener datos del formulario
function obtenerDatosFormulario() {
  const habilitadoValue = document.getElementById('habilitado').value;
  
  return {
    Cedula: parseInt(document.getElementById('cedula').value),
    Nombres: document.getElementById('nombres').value,
    Area: document.getElementById('area').value,
    Estado: document.getElementById('estado').value,
    Sede: document.getElementById('sede').value,
    Cargo: document.getElementById('cargo').value,
    EstadoOperario: document.getElementById('estadoOperario').value,
    FechaHabilitacion: document.getElementById('fechaHabilitacion').value,
    Habilitado: habilitadoValue === "" ? null : habilitadoValue === "true"
  };
}

// Función para mostrar alerta y luego recargar la página
function mostrarAlertaYRecargar(mensaje) {
  alert(mensaje);
  window.location.reload();
}

// Función para guardar nuevo personal
async function guardarPersonal() {
  const personal = obtenerDatosFormulario();
  
  try {
    mostrarLoading(); // Mostrar loading
    
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(personal)
    });
    
    if (!response.ok) {
      throw new Error('Error al guardar');
    }
    
    // Usar la nueva función en lugar de un simple alert
    mostrarAlertaYRecargar('Personal guardado exitosamente');
    
  } catch (error) {
    console.error('Error al guardar personal:', error);
    alert('Ocurrió un error al guardar el personal');
    ocultarLoading();
  }
}

// Función para actualizar personal
async function actualizarPersonal() {
  const personal = obtenerDatosFormulario();
  
  try {
    mostrarLoading(); // Mostrar loading
    
    const response = await fetch(`${API_URL}/${personal.Cedula}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(personal)
    });
    
    if (!response.ok) {
      throw new Error('Error al actualizar');
    }
    
    // Usar la nueva función en lugar de un simple alert
    mostrarAlertaYRecargar('Personal actualizado exitosamente');
    
  } catch (error) {
    console.error('Error al actualizar personal:', error);
    alert('Ocurrió un error al actualizar el personal');
    ocultarLoading();
  }
}

// Función para eliminar personal
async function eliminarPersonal() {
  const cedula = document.getElementById('cedula').value;
  
  if (!confirm('¿Está seguro de eliminar este registro?')) {
    return;
  }
  
  try {
    mostrarLoading(); // Mostrar loading
    
    const response = await fetch(`${API_URL}/${cedula}`, {
      method: 'DELETE'
    });
    
    if (!response.ok) {
      throw new Error('Error al eliminar');
    }
    
    // Usar la nueva función en lugar de un simple alert
    mostrarAlertaYRecargar('Personal eliminado exitosamente');
    
  } catch (error) {
    console.error('Error al eliminar personal:', error);
    alert('Ocurrió un error al eliminar el personal');
    ocultarLoading();
  }
}

// Event Listeners
closePersonalBtn.addEventListener('click', cerrarModalPersonal);
btnBuscar.addEventListener('click', buscarPersonalPorCedula);
btnGuardar.addEventListener('click', guardarPersonal);
btnActualizar.addEventListener('click', actualizarPersonal);
btnEliminar.addEventListener('click', eliminarPersonal);
btnLimpiar.addEventListener('click', limpiarFormulario);

// Cerrar el modal cuando se hace clic fuera de él
window.addEventListener('click', (event) => {
  if (event.target === modalPersonal) {
    cerrarModalPersonal();
  }
});

// Inicialización
btnActualizar.disabled = true;
btnEliminar.disabled = true;

// Asegurarse de que el loading está oculto inicialmente
ocultarLoading();

// Para añadir un botón que abra el modal, puedes agregar esto donde lo necesites:
// document.getElementById('botonAbrirModalPersonal').addEventListener('click', abrirModalPersonal); 