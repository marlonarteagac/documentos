import Swal from "sweetalert2";

//Mensaje de éxito
export function mostrarExito(mensaje) {
  Swal.fire({
    icon: "success",
    title: "Éxito",
    text: mensaje,
    confirmButtonColor: "#198754",
  });
}

//Mensaje de error
export function mostrarError(mensaje) {
  Swal.fire({
    icon: "error",
    title: "Error",
    text: mensaje,
    confirmButtonColor: "#dc3545",
  });
}

// Confirmar acción (reemplaza window.confirm)
export async function confirmarAccion(mensaje) {
  const result = await Swal.fire({
    title: "¿Estás seguro?",
    text: mensaje,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, continuar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#198754",
    cancelButtonColor: "#dc3545",
  });

  return result.isConfirmed;
}
