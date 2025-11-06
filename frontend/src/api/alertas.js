import Swal from "sweetalert2";

//Mensaje de éxito (Aceptar únicamente)
export function mostrarExito(mensaje) {
  Swal.fire({
    icon: "success",
    title: "¡Éxito!",
    text: mensaje,
    confirmButtonText: "Aceptar",
    confirmButtonColor: "#198754", // Verde opaco
    background: "#f8f9fa",
  });
}

//Mensaje de error (Aceptar únicamente)
export function mostrarError(mensaje) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: mensaje,
    confirmButtonText: "Aceptar",
    confirmButtonColor: "#dc3545", // Rojo opaco
    background: "#f8f9fa",
  });
}

// Confirmar acción 
export async function confirmarAccion(mensaje) {
  const result = await Swal.fire({
    title: "¿Estás seguro?",
    text: mensaje,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#198754", // Verde opaco
    cancelButtonColor: "#dc3545", // Rojo opaco
    background: "#f8f9fa",
    reverseButtons: false, 
  });

  return result.isConfirmed;
}
