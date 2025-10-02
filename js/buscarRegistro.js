export const buscarPorCedula = (arreglo, cedula) => {
  console.log(arreglo, cedula);
  return arreglo.find((persona) => persona.Cedula === parseInt(cedula)) || null;
};
