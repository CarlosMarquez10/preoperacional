import { cantPendiente } from "./variablesDom.js";
// funcion para calcular la cantidad de operarios que no se han habilitado
export const pendientes = (datos) => {
  let pendientestotal = 0;

  if (datos && datos !== undefined) {
    datos.forEach((operario) => {
      if (operario.Habilitado === "") {
        pendientestotal++;
      }
    });
  } else {
    console.error("El dato 'personal' no está disponible en 'datos'.");
  }

  return pendientestotal;
};

// Función para mostrar la cantidad de operarios que no se han habilitado
export async function penditescantidad(datos) {
  // fecha de actualizacion
  

  if (datos && datos !== undefined) {
    cantPendiente.textContent = "";
    cantPendiente.textContent = pendientes(datos) || 0;
  } else {
    console.error("El dato 'personal' no está disponible en 'datos'.");
  }
}
