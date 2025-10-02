import { tablaPreoperacionales, cantPendiente } from "./variablesDom.js";
import { ordenarDatosPorSedeYArea } from "./ordenarDatosPorSedeyArea.js";
import { pendientes, penditescantidad } from "./PendientesCantidad.js";
import { buscarPorCedula } from "./buscarRegistro.js";

let datoH = "";

// Función para mostrar los operarios que no se han habilitados
export async function habilitadosPendientes(datos) {
  cantPendiente.textContent = "";
  penditescantidad(datos);
  // Verificar si ya existen los elementos; si no, crearlos.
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
    loader.innerText = "Cargando datos...";
    document.body.appendChild(loader);
  }

  // Mostrar el overlay y el loader
  overlay.style.display = "block";
  loader.style.display = "block";

  // Esperar un breve periodo para que el navegador actualice el DOM
  await new Promise((resolve) => setTimeout(resolve, 50));

  try {
    datoH = datos;
    tablaPreoperacionales.innerHTML = "";

    //penditescantidad(datos);

    if (Array.isArray(datos)) {
      // Filtrar los operarios que no están habilitados
      const datosFiltrados = datos.filter(
        (operario) => operario.Habilitado === ""
      );

      // Ordenar los datos antes de insertarlos en la tabla
      const datosOrdenados = ordenarDatosPorSedeYArea(datosFiltrados);

      datosOrdenados.forEach((operario) => {
        let row = document.createElement("tr");
        row.classList.add("rowpendiente");

        let cedulaCell = document.createElement("td");
        cedulaCell.textContent = operario.Cedula;
        cedulaCell.classList.add("cell", "center");
        row.appendChild(cedulaCell);

        let nombresCell = document.createElement("td");
        nombresCell.textContent = operario.Nombres;
        nombresCell.classList.add("cell");
        row.appendChild(nombresCell);

        let sedeCell = document.createElement("td");
        sedeCell.textContent = operario.Sede;
        sedeCell.classList.add("cell", "center");
        row.appendChild(sedeCell);

        let cargoCell = document.createElement("td");
        cargoCell.textContent = operario.Area;
        cargoCell.classList.add("cell", "center");
        row.appendChild(cargoCell);

        let estadoCell = document.createElement("td");
        estadoCell.textContent = operario.Estado;
        estadoCell.classList.add("cell", "center");
        row.appendChild(estadoCell);

        let fechaHabilitacionCell = document.createElement("td");
        fechaHabilitacionCell.textContent = operario.hora_reporte;
        fechaHabilitacionCell.classList.add("cell", "center");
        row.appendChild(fechaHabilitacionCell);

        let estadoOperarioCell = document.createElement("td");
        estadoOperarioCell.textContent = operario.EstadoOperario;
        estadoOperarioCell.classList.add("cell", "center");
        row.appendChild(estadoOperarioCell);

        tablaPreoperacionales.appendChild(row);
      });
    } else {
      console.error("El dato 'datos' no es un array o está vacío.");
    }
  } catch (error) {
    console.error("Error al procesar los datos:", error);
  } finally {
    // Ocultar el overlay y el loader al finalizar
    overlay.style.display = "none";
    loader.style.display = "none";
  }
}

// Función para mostrar los operarios que no se han habilitados pero al seleccionar una regional.
export const PendienteRegional = (datos, regional) => {
  tablaPreoperacionales.innerHTML = "";

  if (Array.isArray(datos)) {
    // Filtrar los operarios que no están habilitados y pertenecen a la regional seleccionada
    const datosFiltrados = datos.filter(
      (operario) => operario.Habilitado === "" && operario.Sede === regional
    );
    cantPendiente.textContent = datosFiltrados.length;
    // Ordenar los datos antes de insertarlos en la tabla
    const datosOrdenados = ordenarDatosPorSedeYArea(datosFiltrados);

    datosOrdenados.forEach((operario) => {
      let row = document.createElement("tr");
      row.classList.add("rowpendiente");

      let cedulaCell = document.createElement("td");
      cedulaCell.textContent = operario.Cedula;
      cedulaCell.classList.add("cell", "center");
      row.appendChild(cedulaCell);

      let nombresCell = document.createElement("td");
      nombresCell.textContent = operario.Nombres;
      nombresCell.classList.add("cell");
      row.appendChild(nombresCell);

      let sedeCell = document.createElement("td");
      sedeCell.textContent = operario.Sede;
      sedeCell.classList.add("cell", "center");
      row.appendChild(sedeCell);

      let cargoCell = document.createElement("td");
      cargoCell.textContent = operario.Area;
      cargoCell.classList.add("cell", "center");
      row.appendChild(cargoCell);

      let estadoCell = document.createElement("td");
      estadoCell.textContent = operario.Estado;
      estadoCell.classList.add("cell", "center");
      row.appendChild(estadoCell);

      let fechaHabilitacionCell = document.createElement("td");
      fechaHabilitacionCell.textContent = operario.hora_reporte;
      fechaHabilitacionCell.classList.add("cell", "center");
      row.appendChild(fechaHabilitacionCell);

      let estadoOperarioCell = document.createElement("td");
      estadoOperarioCell.textContent = operario.EstadoOperario;
      estadoOperarioCell.classList.add("cell", "center");
      row.appendChild(estadoOperarioCell);

      let buttonCell = document.createElement("td");
      buttonCell.classList.add("cell", "center");
      let button = document.createElement("button");
      button.classList.add("btn-abrir-modal");
      button.onclick = function () {
        // Acción del botón
      };
      let img = document.createElement("img");
      img.src = "img/lapiz.png";
      img.alt = "Editar";
      img.classList.add("img-lapiz");
      button.appendChild(img);
      buttonCell.appendChild(button);
      // row.appendChild(buttonCell);

      tablaPreoperacionales.appendChild(row);
    });
  } else {
    console.error("El dato 'datos' no es un array o está vacío.");
  }
};

export const HabilitadoTipos = (datos, tipo) => {
  tablaPreoperacionales.innerHTML = "";

  if (Array.isArray(datos)) {
    // Filtrar los datos antes de ordenarlos
    const datosFiltrados = datos.filter(
      (operario) =>
        operario.Habilitado === "Si" && operario.TipoDeHabilitacion === tipo
    );
    cantPendiente.textContent = datosFiltrados.length;

    // Ordenar los datos antes de insertarlos en la tabla
    const datosOrdenados = ordenarDatosPorSedeYArea(datosFiltrados);

    datosOrdenados.forEach((operario) => {
      let row = document.createElement("tr");
      row.classList.add("rowpendiente");

      // Creamos las celdas y asignamos los valores correspondientes
      let cedulaCell = document.createElement("td");
      cedulaCell.textContent = operario.Cedula;
      cedulaCell.classList.add("cell", "center");
      row.appendChild(cedulaCell);

      let nombresCell = document.createElement("td");
      nombresCell.textContent = operario.Nombres;
      nombresCell.classList.add("cell");
      row.appendChild(nombresCell);

      let sedeCell = document.createElement("td");
      sedeCell.textContent = operario.Sede;
      sedeCell.classList.add("cell", "center");
      row.appendChild(sedeCell);

      let cargoCell = document.createElement("td");
      cargoCell.textContent = operario.Area;
      cargoCell.classList.add("cell", "center");
      row.appendChild(cargoCell);

      let estadoCell = document.createElement("td");
      estadoCell.textContent = operario.Estado;
      estadoCell.classList.add("cell", "center");
      row.appendChild(estadoCell);

      let fechaHabilitacionCell = document.createElement("td");
      fechaHabilitacionCell.textContent = operario.hora_reporte;
      fechaHabilitacionCell.classList.add("cell", "center");
      row.appendChild(fechaHabilitacionCell);

      let estadoOperarioCell = document.createElement("td");
      estadoOperarioCell.textContent = operario.EstadoOperario;
      estadoOperarioCell.classList.add("cell", "center");
      row.appendChild(estadoOperarioCell);

      let buttonCell = document.createElement("td");
      buttonCell.classList.add("cell", "center");
      let button = document.createElement("button");
      button.classList.add("btn-abrir-modal");
      button.onclick = function () {
        // Acción del botón
      };
      let img = document.createElement("img");
      img.src = "img/lapiz.png";
      img.alt = "Editar";
      img.classList.add("img-lapiz");
      button.appendChild(img);
      buttonCell.appendChild(button);
      // Puedes agregar la celda de botón si lo necesitas:
      // row.appendChild(buttonCell);

      // Aquí se usa la función buscarPorCedula para validar la ResumenCharla
      // Asegúrate de que 'preoperacionales.personal' esté disponible y tenga la estructura correcta.
      const registroEncontrado = buscarPorCedula(datos, operario.Cedula);
      if (
        registroEncontrado &&
        registroEncontrado.ResumenCharla &&
        registroEncontrado.ResumenCharla.length < 100
      ) {
        row.classList.add("warning");
      }

      tablaPreoperacionales.appendChild(row);
    });
  } else {
    console.error("El dato 'datos' no es un array o está vacío.");
  }
};


export const ConsultaFechaPendiente = (datos) => {
  tablaPreoperacionales.innerHTML = "";

  // Verificar que 'datos' sea un array antes de procesarlo
  if (Array.isArray(datos)) {
    // Definir el orden de las sedes
    const ordenSedes = [
      "CUCUTA",
      "PAMPLONA",
      "OCAÑA",
      "TIBU",
      "TIBU-PUEBLOS",
      "AGUACHICA",
    ];

    // Ordenar datos por 'Sede' según el orden predefinido y luego por 'Area'
    datos.sort((a, b) => {
      const indexA = ordenSedes.indexOf(a.Sede);
      const indexB = ordenSedes.indexOf(b.Sede);

      if (indexA !== indexB) {
        return indexA - indexB; // Orden según el índice en ordenSedes
      }

      // Si las sedes son iguales, ordenar por 'Area'
      if (a.Area < b.Area) return -1;
      if (a.Area > b.Area) return 1;
      return 0;
    });

    // Insertar los datos en la tabla ya ordenados
    datos.forEach((operario) => {
      if (operario.Habilitado === "") {
        let row = document.createElement("tr");
        row.classList.add("rowpendiente");

        let cedulaCell = document.createElement("td");
        cedulaCell.textContent = operario.Cedula;
        cedulaCell.classList.add("cell", "center");
        row.appendChild(cedulaCell);

        let nombresCell = document.createElement("td");
        nombresCell.textContent = operario.Nombres;
        nombresCell.classList.add("cell");
        row.appendChild(nombresCell);

        let sedeCell = document.createElement("td");
        sedeCell.textContent = operario.Sede;
        sedeCell.classList.add("cell", "center");
        row.appendChild(sedeCell);

        let cargoCell = document.createElement("td");
        cargoCell.textContent = operario.Area;
        cargoCell.classList.add("cell", "center");
        row.appendChild(cargoCell);

        let estadoCell = document.createElement("td");
        estadoCell.textContent = operario.Estado;
        estadoCell.classList.add("cell", "center");
        row.appendChild(estadoCell);

        let fechaHabilitacionCell = document.createElement("td");
        fechaHabilitacionCell.textContent = operario.hora_reporte;
        fechaHabilitacionCell.classList.add("cell", "center");
        row.appendChild(fechaHabilitacionCell);

        let estadoOperarioCell = document.createElement("td");
        estadoOperarioCell.textContent = operario.EstadoOperario;
        estadoOperarioCell.classList.add("cell", "center");
        row.appendChild(estadoOperarioCell);

        let buttonCell = document.createElement("td");
        buttonCell.classList.add("cell", "center");
        let button = document.createElement("button");
        button.classList.add("btn-abrir-modal");
        button.onclick = function () {
          // Acción del botón
        };
        let img = document.createElement("img");
        img.src = "img/lapiz.png";
        img.alt = "Editar";
        img.classList.add("img-lapiz");
        button.appendChild(img);
        buttonCell.appendChild(button);
        // row.appendChild(buttonCell);

        tablaPreoperacionales.appendChild(row);
      }
    });
  } else {
    console.error("El dato 'registros' no es un array o está vacío:", datos);
  }
};
