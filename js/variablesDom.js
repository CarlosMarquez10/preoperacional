// fecha de la actualizacion
export let timeActualizacion = document.getElementById("date_timer")

// handle de subir archivos 
export let DownloadButton = document.getElementById('DownloadButton');
export let fileInputDownload = document.getElementById("fileInputDownload");
export let uploadButton = document.getElementById("uploadButton");
export let fileInput = document.getElementById("fileInput");

// text area para la observacion
export let observacion = document.getElementById("TextAreaObs");

// Cards.js
export let cardMoto = document.getElementById("contadorMotos");
export let cardCarros = document.getElementById("contadorCarros");
export let cartCaminante = document.getElementById("contadorCaminantes");
export let cardTotal = document.getElementById("contadorTotal");
export let porcentajeMotos = document.getElementById("porcenMotos");
export let porcentajeCarros = document.getElementById("porcenCarros");
export let porcentajeCaminante = document.getElementById("porcenCaminante");
export let totalPorcentaje = document.getElementById("totalPorcentaje");
//MostrarPendientes.js
export let tablaPreoperacionales = document.getElementById(
  "tablaPreoperacionales"
);
// BarraLateral.js
export let cantidadCucuta = document.getElementById("cantidadRC");
export let porcentaJeCucuta = document.getElementById("porcenRC");
export let cantidadPamplona = document.getElementById("cantidadRP");
export let porcentajePamplona = document.getElementById("porcenRP");
export let cantidadOcana = document.getElementById("cantidadRO");
export let porcentajeOcana = document.getElementById("porcenRO");
export let cantidadTibu = document.getElementById("cantidadRT");
export let porcentajeTibu = document.getElementById("porcenRT");
export let cantidadTibuPueblos = document.getElementById("cantidadRTP");
export let porcentajeTibuPueblos = document.getElementById("porcenRTP");
export let cantidadAguachica = document.getElementById("cantidadRA");
export let porcentajeAguachica = document.getElementById("porcenRA");
// pendientesCantidad.js
export let cantPendiente = document.getElementById("cantPendiente");

///////// MODAL /////////

// Obtener el modal
export let modal = document.getElementById("myModal");
// Obtener el botón de cerrar
export let span = document.getElementsByClassName("close")[0];
// Obtener el textarea y el select del modal
export let modalTextArea = document.getElementById("modalTextArea");
export let modalSelect = document.getElementById("modalSelect");

// Obtener el botón de guardar
export let modalSaveButton = document.getElementById("modalSaveButton");

// Asignar el evento de clic a las filas de la tabla
export let tablaoperacional = document.getElementById("tablaPreoperacionales");

// exportar datos de la tabla que muestra los datos en el dom

export let exportarDataExcel = document.getElementById("btn-excelDowload")

export const motivos = {
  ACT: "Activo",
  INP: "Inoperativo",
  PTE: "Inconveniente Temis, Pte por descargar",
};

// contenedor de la imagen de perfil

export let contenedorImagen = document.getElementById("containerfoto");