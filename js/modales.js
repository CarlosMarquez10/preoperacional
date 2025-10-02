import { motivos } from "./variablesDom.js";


// Función para abrir el modal
function openModal() {
  modal.style.display = "block";
}

// Función para cerrar el modal
span.onclick = function() {
  modal.style.display = "none";
}

// Cerrar el modal si se hace clic fuera de él
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Función para guardar los datos del modal
modalSaveButton.onclick = function() {
    let text = modalTextArea.value;
    let selectedOption = modalSelect.value;
    let motivo = motivos[selectedOption]; // Obtener el motivo seleccionado

    // Obtener el documento del registro que se está editando
    let documento = text.split('\n')[0].split(': ')[1];

    // Buscar el registro en BDPERSONAL
    let registro = BDPERSONAL.find(persona => persona.CEDULA === documento);

    if (registro) {
        // Actualizar la observación y la fecha
        registro.observacion = motivo;
        registro.fecha = new Date().toLocaleDateString(); // Fecha actual

        // No descargar el archivo CSV aquí, solo actualizar BDPERSONAL
        //console.log("Registro actualizado:", registro);

        // Actualizar la tabla para reflejar los cambios
        mostrarDatos(PREOPERACIONALES);
    }

    //console.log("Texto:", text);
    //console.log("Opción seleccionada:", selectedOption);
    modal.style.display = "none";
}

// Asignar el evento de clic a las filas de la tabla
tablaoperacional.addEventListener("click", function(event) {
  if (event.target.tagName === "TD") {
    let row = event.target.parentElement;
    let documento = row.cells[0].textContent;
    let nombre = row.cells[1].textContent;
    let regional = row.cells[2].textContent;
    let area = row.cells[3].textContent;
    let fecha = row.cells[4].textContent;


    // Aquí puedes cargar los datos en el modal si es necesario
    modalTextArea.value = `Documento: ${documento}\nNombre: ${nombre}\nRegional: ${regional}\nArea: ${area}\nFecha: ${fecha}`;
    openModal();
  }
});

export function abrirModal(documento, nombre, regional, area) {
    // Buscar el registro en BDPERSONAL
    let registro = BDPERSONAL.find(persona => persona.CEDULA === documento);

    // Cargar los datos en el modal
    modalTextArea.value = `Documento: ${documento}\nNombre: ${nombre}\nRegional: ${regional}\nArea: ${area}\nFecha: ${fecha}`;
    
    // Si existe una observación, cargarla en el textarea
    if (registro.observacion) {
        modalTextArea.value += `\nObservación: ${registro.observacion}`;
    }

    // Si existe una fecha, cargarla en el textarea
    if (registro.fecha) {
        modalTextArea.value += `\nFecha: ${registro.fecha}`;
    }

    openModal();
}

