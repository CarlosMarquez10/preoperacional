export const ordenarDatosPorSedeYArea = (datos) => {
    const ordenSedes = ["CUCUTA", "PAMPLONA", "OCAÑA", "TIBU", "TIBU-PUEBLOS", "AGUACHICA"];
  
    return datos.sort((a, b) => {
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
  };
  