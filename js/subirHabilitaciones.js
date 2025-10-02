export async function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) {
      alert("Por favor selecciona un archivo.");
      return;
    }
  
    // Verificar si ya existen los elementos; de lo contrario, crearlos.
    let overlay = document.getElementById("overlay");
    let loader = document.getElementById("loader");
  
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
      loader.innerText = "Subiendo archivo...";
      document.body.appendChild(loader);
    }
  
    // Mostrar el overlay y el loader
    overlay.style.display = "block";
    loader.style.display = "block";
  
    // Permitir que el DOM se actualice para mostrar el loader
    await new Promise(resolve => setTimeout(resolve, 50));
  
    const formData = new FormData();
    formData.append("archivo", file);
  
    try {
      const response = await fetch("https://74pbcspn-3017.use2.devtunnels.ms/SubirArchivo", {
        method: "POST",
        body: formData
      });
  
      const result = await response.json();
  
      if (response.ok) {
        alert(`Archivo subido exitosamente: ${result.filename}`);
      } else {
        alert(`Error al subir el archivo: ${result.error}`);
      }
    } catch (error) {
      console.error("Error subiendo el archivo:", error);
      alert("Hubo un error al subir el archivo.");
    } finally {
      // Ocultar el overlay y el loader al finalizar la operación
      overlay.style.display = "none";
      loader.style.display = "none";
    }
  }
  