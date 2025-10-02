// exportar las variables a un archivo separado para que sean accesibles globalmente
import {cardMoto, cardCarros, cartCaminante, cardTotal, porcentajeMotos, porcentajeCarros, porcentajeCaminante, totalPorcentaje, timeActualizacion } from "./variablesDom.js";

////// FUNCIONES DE CALCULO ////////

// Funciones para calcular los porcentajes de habilitación
const porcentaje = (tipoHabilitacion, totalOperarios) => {
  let porMotos = ((tipoHabilitacion / totalOperarios) * 100).toFixed(2);
  return porMotos;
};

////// FUNCIONES QUE RENDERZAN EN EL DOM ////////

export async function Card(datos) {
  if (datos && datos !== undefined) {
    // card de la motos
    cardMoto.textContent = datos.Moto;
    porcentajeMotos.textContent = `${porcentaje(
      datos.Moto,
      datos.Total
    )}% Completado`;

    // card de los carros
    cardCarros.textContent = datos.Carro;
    porcentajeCarros.textContent = `${porcentaje(
      datos.Carro,
      datos.Total
    )}% Completado`;

    // card de los caminantes
    cartCaminante.textContent = datos.Caminante;
    porcentajeCaminante.textContent = `${porcentaje(
      datos.Caminante,
      datos.Total
    )}% Completado`;

    // card de los totales
    cardTotal.textContent = `${datos.Habilitados}/${datos.Total}`;
    totalPorcentaje.textContent = `${porcentaje(
      datos.Habilitados,
      datos.Total
    )}% Completado`;

    timeActualizacion.textContent = datos.hora_reporte;
  } else {
    console.error("El dato 'Moto' no está disponible en 'datos'.");
  }
}


