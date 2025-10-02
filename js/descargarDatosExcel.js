export async function exportarPendientes() {
  // Obtener la tabla y el cuerpo de la tabla
  const tabla = document.getElementById("ordersDatatable");
  const tbody = document.getElementById("tablaPreoperacionales");
  if (!tbody || tbody.rows.length === 0) {
    alert("No hay datos para exportar.");
    return;
  }

  // Verificar si ya existe el overlay; de lo contrario, crearlo.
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

  // Verificar si ya existe el loader; de lo contrario, crearlo.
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
    loader.innerText = "Exportando datos...";
    document.body.appendChild(loader);
  }

  // Mostrar el overlay y el loader
  overlay.style.display = "block";
  loader.style.display = "block";

  // Esperar un breve periodo para que el navegador actualice el DOM y se muestre el loader
  await new Promise(resolve => setTimeout(resolve, 50));

  // Crear un nuevo libro de Excel
  const wb = XLSX.utils.book_new();

  // Preparar un array para los datos de la hoja
  const wsData = [];

  // Obtener los encabezados de la tabla (desde el thead)
  const headers = [];
  const headerCells = tabla.querySelectorAll("thead tr th");
  headerCells.forEach(th => {
    headers.push(th.textContent.trim());
  });
  wsData.push(headers);

  // Obtener las filas de datos (excluyendo la columna de acción, índice 6)
  const rows = tbody.querySelectorAll("tr");
  rows.forEach(row => {
    const rowData = [];
    const cells = row.querySelectorAll("td");
    cells.forEach((cell, index) => {
      if (index !== 6) {
        rowData.push(cell.textContent.trim());
      }
    });
    wsData.push(rowData);
  });

  // Crear la hoja de cálculo a partir del array de datos
  const ws = XLSX.utils.aoa_to_sheet(wsData);

  // Agregar la hoja al libro
  XLSX.utils.book_append_sheet(wb, ws, "Preoperacionales");

  // Descargar el archivo Excel
  XLSX.writeFile(wb, "preoperacionales.xlsx");

  // Ocultar el overlay y el loader al finalizar
  overlay.style.display = "none";
  loader.style.display = "none";
}
