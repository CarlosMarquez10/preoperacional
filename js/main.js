import { fetchPreoperacionales } from "./api.js";
import { Card } from "./Cards.js";
import { barraLateralRegionales } from "./BarraLateral.js";
import {
  habilitadosPendientes,
  PendienteRegional,
  HabilitadoTipos,
  ConsultaFechaPendiente,
} from "./MostrarPendientes.js";
import { penditescantidad } from "./PendientesCantidad.js";
import { modal, span, contenedorImagen, modalTextArea, modalSelect, modalSaveButton, tablaoperacional, motivos, uploadButton, fileInput, DownloadButton, fileInputDownload, exportarDataExcel } from "./variablesDom.js";
import { handleFileUpload } from "./subirHabilitaciones.js";
import { handleFileDownload } from "./subirMensual.js";
import { exportarPendientes } from "./descargarDatosExcel.js";
import { buscarPorCedula } from "./buscarRegistro.js";


let preoperacionales = []

async function init() {
  preoperacionales = await fetchPreoperacionales();

  if (preoperacionales) {
    Card(preoperacionales.resumen);
    barraLateralRegionales(preoperacionales.personal);
    habilitadosPendientes(preoperacionales.personal);
  }

 

}

window.filtrarRegional = function (regional) {
  // Filtrar datos considerando normalización de caracteres
  PendienteRegional(preoperacionales.personal, regional);
};


window.filterHabilitadoCard = function (tipo) {
  //console.log("Filtrando por regional:", tipo);
  
  // Filtrar datos considerando normalización de caracteres
  HabilitadoTipos(preoperacionales.personal, tipo);
};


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
// Función para guardar los datos del modal
modalSaveButton.onclick = async function() {
  // 1) Obtenemos el texto del modal y la opción del Select
  let text = modalTextArea.innerText;  // Usamos innerText en lugar de value
  let selectedOption = modalSelect.value;

  // 2) Extraemos la cédula (Documento) según el formato "Documento: 12345678"
  let documento = text.split('\n')[0].split(': ')[1];

  // 3) Opcional: si tienes mapeo de 'selectedOption' a un texto más descriptivo
  let motivo = motivos[selectedOption]; 

  // 4) Enviamos al backend con fetch
  try {
    const response = await fetch("https://74pbcspn-3017.use2.devtunnels.ms/actualizarEstadoOperario", {
      method: "PUT", // o POST, según tu endpoint
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        cedula: documento,
        estado: selectedOption,    // valor crudo del select
        observacion: motivo       // texto mapeado
      }),
    });

    if (!response.ok) {
      throw new Error("Error al actualizar el registro en el servidor");
    }

    const result = await response.json();
    alert("Registro actualizado correctamente");

    // Cierra el modal
    modal.style.display = "none";

    // Aquí podrías volver a cargar los datos o refrescar la tabla si es necesario
    await init();
  } catch (error) {
    console.error("Error actualizando el registro:", error);
    alert("Ocurrió un error al actualizar el registro en el servidor.");
  }
};

// Agregar un evento al hacer clic en la tabla he insertar los datos en el modal


    // Evento de clic en las filas de la tabla para cargar y mostrar el modal
    tablaoperacional.addEventListener("click", function(event) {
      if (event.target.tagName === "TD") {
        var row = event.target.parentElement;
        var documento = row.cells[0].textContent.trim();
        var nombre = row.cells[1].textContent.trim();
        var regional = row.cells[2].textContent.trim();
        var area = row.cells[3].textContent.trim();
        var estado = row.cells[4].textContent.trim();
        let fecha = row.cells[6].textContent.trim();

        const obs = buscarPorCedula(preoperacionales.personal, documento);
        let Resumen = obs.ResumenCharla || "";

        // Insertar la imagen
        contenedorImagen.innerHTML = `
          <img src="./js/fotoEmpleados/${parseInt(documento)}.jpg" alt="Imagen de perfil">
        `;

        // Se carga la información en el modal utilizando innerHTML
        document.getElementById("modalTextArea").innerHTML = `
          <p><strong>Documento:</strong> ${documento}</p>
          <p><strong>Nombre:</strong> ${nombre}</p>
          <p><strong>Regional:</strong> ${regional}</p>
          <p><strong>Área:</strong> ${area}</p>
          <p><strong>Estado:</strong> ${estado}</p>
          <p><strong>Fecha:</strong> ${fecha}</p>
          <p><strong class="resumenObs">Resumen:</strong> ${Resumen}</p>
        `;
        
        openModal();
      }
    });

    // Al cargar la página, se recorre cada fila y se aplica el fondo si la observación tiene menos de 60 caracteres.
    document.addEventListener("DOMContentLoaded", function() {
      //const tabla = document.getElementById("tablaoperacional");
      const rows = tablaoperacional.getElementsByTagName("tr");
      // Se asume que la primera fila es el encabezado, por lo que se inicia en 1.
      for (let i = 1; i < rows.length; i++) {
        let row = rows[i];
        let documento = row.cells[0].textContent.trim();
        const obs = buscarPorCedula(preoperacionales.personal, documento);
        let observacion = obs.ResumenCharla || "";
        // Aplica el color si la observación tiene menos de 60 caracteres.
        if (observacion.length < 60) {
          row.style.backgroundColor = "#ff6c6c"; // Color rosado rojizo.
        } else {
          row.style.backgroundColor = "";
        }
      }
    });




function abrirModal(documento, nombre, regional, area) {
    // Buscar el registro en BDPERSONAL
    let registro = BDPERSONAL.find(persona => persona.CEDULA === documento);

    // Cargar los datos en el modal
    modalTextArea.value = `Documento: ${documento}\nNombre: ${nombre}\nRegional: ${regional}\nArea: ${area}\nArea: ${Estado}\nFecha: ${fecha}`;
    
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


// Cuando se haga clic en el botón, activamos el input file
uploadButton.addEventListener("click", () => {
    fileInput.click();
});

// Cuando se haga clic en el botón, activamos el input file
DownloadButton.addEventListener("click", () => {
  fileInputDownload.click();
});


// Cuando el usuario seleccione un archivo, llamamos a handleFileUpload
fileInput.addEventListener("change", handleFileUpload);

// Cuando el usuario seleccione un archivo, llamamos a handleFileUpload
fileInputDownload.addEventListener("change", handleFileDownload);

// descargar el archivo de la base de datos habdiaria.
document.addEventListener("DOMContentLoaded", function () {
  const downloadButton = document.getElementById("DownloadDbButton");

  // Elementos para el overlay y loader (spinner)
  const overlay = document.createElement("div");
  overlay.id = "overlay";
  overlay.style.display = "none";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
  overlay.style.zIndex = "999";
  document.body.appendChild(overlay);

  const loader = document.createElement("div");
  loader.id = "loader";
  loader.style.display = "none";
  loader.style.position = "fixed";
  loader.style.top = "50%";
  loader.style.left = "50%";
  loader.style.transform = "translate(-50%, -50%)";
  loader.style.padding = "15px";
  loader.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
  loader.style.color = "white";
  loader.style.borderRadius = "5px";
  loader.style.zIndex = "1000";
  loader.innerText = "Descargando...";
  document.body.appendChild(loader);

  if (downloadButton) {
    downloadButton.addEventListener("click", async function () {
      overlay.style.display = "block";
      loader.style.display = "block";

      try {
        // Realizamos la solicitud con fetch
        const response = await fetch("https://74pbcspn-3017.use2.devtunnels.ms/DB_habdiaria");

        // Si la respuesta no es exitosa, obtenemos el mensaje de error
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Error al descargar el archivo");
        }

        // Convertir la respuesta en un blob para crear el archivo
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "DB_habdiaria.xlsx";
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);

      } catch (error) {
        // Mostrar el error en un alert sin redirigir la página
        alert(error.message);
      } finally {
        // Ocultar el overlay y el loader
        overlay.style.display = "none";
        loader.style.display = "none";
      }
    });
  } else {
    console.error("No se encontró el botón de descarga");
  }
});


// funcion para enviar la consulta de la fechas, se van enviar los datos al backend.

// Asegúrate de que el DOM esté listo para evitar errores
document.addEventListener("DOMContentLoaded", () => {
  const formFechas = document.getElementById("formFechas");
  const btnEnviarFechas = document.getElementById("btnEnviarFechas");

  btnEnviarFechas.addEventListener("click", async (event) => {
    event.preventDefault(); // Previene el submit por defecto del formulario

    // Crear el overlay si no existe
    let overlay = document.getElementById("overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "overlay";
      overlay.style.display = "none";
      overlay.style.position = "fixed";
      overlay.style.top = "0";
      overlay.style.left = "0";
      overlay.style.width = "100%";
      overlay.style.height = "100%";
      overlay.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
      overlay.style.zIndex = "999";
      document.body.appendChild(overlay);
    }

    // Crear el loader si no existe
    let loader = document.getElementById("loader");
    if (!loader) {
      loader = document.createElement("div");
      loader.id = "loader";
      loader.style.display = "none";
      loader.style.position = "fixed";
      loader.style.top = "50%";
      loader.style.left = "50%";
      loader.style.transform = "translate(-50%, -50%)";
      loader.style.padding = "15px";
      loader.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
      loader.style.color = "white";
      loader.style.borderRadius = "5px";
      loader.style.zIndex = "1000";
      loader.innerText = "Consultando datos...";
      document.body.appendChild(loader);
    }

    // Mostrar el overlay y el loader
    overlay.style.display = "block";
    loader.style.display = "block";

    // Esperar un breve periodo para que el DOM se actualice
    await new Promise(resolve => setTimeout(resolve, 50));

    // Obtener valores de los inputs de fecha
    const fechaDesde = document.getElementById("fechaDesde").value;
    const fechaHasta = document.getElementById("fechaHasta").value;

    if (!fechaDesde || !fechaHasta) {
      alert("Por favor selecciona ambas fechas.");
      overlay.style.display = "none";
      loader.style.display = "none";
      return;
    }

    // Construir el payload a enviar
    const datos = { fechaDesde, fechaHasta };

    try {
      const response = await fetch("https://74pbcspn-3017.use2.devtunnels.ms/consultaFecha", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      if (!response.ok) {
        throw new Error("Error en la petición al servidor");
      }

      const data = await response.json();
      // Aquí se procesa la respuesta, actualizando la tabla u otro elemento
      ConsultaFechaPendiente(data.registros);
      penditescantidad(data.registros);
    } catch (error) {
      console.error("Ocurrió un error:", error);
      alert("Ocurrió un error: " + error.message);
    } finally {
      // Ocultar el overlay y el loader al finalizar
      overlay.style.display = "none";
      loader.style.display = "none";
    }

    
  });
});


exportarDataExcel.addEventListener("click", exportarPendientes)

// Agregar evento para abrir el modal de Gestión de Personal
document.addEventListener('DOMContentLoaded', function() {
  const btnGestionPersonal = document.getElementById('btnGestionPersonal');
  if (btnGestionPersonal) {
    btnGestionPersonal.addEventListener('click', function() {
      // Verificar si la función existe
      if (typeof abrirModalPersonal === 'function') {
        abrirModalPersonal();
      }
    });
  }
});

init();
