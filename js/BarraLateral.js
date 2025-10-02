import {
  cantidadCucuta,
  porcentaJeCucuta,
  cantidadPamplona,
  porcentajePamplona,
  cantidadOcana,
  porcentajeOcana,
  cantidadTibu,
  porcentajeTibu,
  cantidadTibuPueblos,
  porcentajeTibuPueblos,
  cantidadAguachica,
  porcentajeAguachica,
} from "./variablesDom.js";

// Función para calcular la cantidad de operarios habilitados por regional
const cantidadHabilitados = (Habilitados, regional) => {
  let totalHabilitados = 0;
  let totalRegional = 0;
  Habilitados.forEach((operario) => {
    if (operario.Habilitado === "Si" && operario.Sede === regional) {
      totalHabilitados++;
    }

    if (operario.Sede === regional) {
      totalRegional++;
    }
  });

  let porcentaje =
    totalRegional > 0
      ? ((totalHabilitados / totalRegional) * 100).toFixed(2)
      : 0;
  let habilidatoRegional = `${totalHabilitados} de ${totalRegional}`;
  return {
    habilitado: habilidatoRegional,
    porcentaje: `${porcentaje}%`,
  };
};

////// FUNCIONES QUE RENDERZAN EN EL DOM ////////

export async function barraLateralRegionales(datos) {
  if (datos && datos !== undefined) {
    // tarjeta de cucuta
    let totalRegional = cantidadHabilitados(datos, "CUCUTA");
    cantidadCucuta.textContent = totalRegional.habilitado;
    porcentaJeCucuta.textContent = totalRegional.porcentaje;

    // tarjeta de pamplona
    totalRegional = cantidadHabilitados(datos, "PAMPLONA");
    cantidadPamplona.textContent = totalRegional.habilitado;
    porcentajePamplona.textContent = totalRegional.porcentaje;

    // tarjeta de ocana
    totalRegional = cantidadHabilitados(datos, "OCAÑA");
    cantidadOcana.textContent = totalRegional.habilitado;
    porcentajeOcana.textContent = totalRegional.porcentaje;

    // tarjeta de tibu
    totalRegional = cantidadHabilitados(datos, "TIBU");
    cantidadTibu.textContent = totalRegional.habilitado;
    porcentajeTibu.textContent = totalRegional.porcentaje;

    // tarjeta de tibu pueblos
    totalRegional = cantidadHabilitados(datos, "TIBU-PUEBLOS");
    cantidadTibuPueblos.textContent = totalRegional.habilitado;
    porcentajeTibuPueblos.textContent = totalRegional.porcentaje;

    // tarjeta de aguachica
    totalRegional = cantidadHabilitados(datos, "AGUACHICA");
    cantidadAguachica.textContent = totalRegional.habilitado;
    porcentajeAguachica.textContent = totalRegional.porcentaje;
  } else {
    console.error("El dato 'personal' no está disponible en 'datos'.");
  }
}
