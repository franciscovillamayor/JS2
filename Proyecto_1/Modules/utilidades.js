/**
 * utilidades generales para la interfaz y validaciones
 */

// mostrar mensajes visuales sin usar alert
export const mostrarMensaje = (idContenedor, texto, tipo = 'info') => {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;

  const clases = {
    error: 'alert-danger',
    exito: 'alert-success',
    info: 'alert-info',
    aviso: 'alert-warning'
  };

  contenedor.innerHTML = `
    <div class="alert ${clases[tipo]} alert-dismissible fade show border-0 shadow-sm" role="alert">
      <small>${texto}</small>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
};

// verificar si un valor es numérico
export const esNumeroValido = (valor) => {
  if (valor === '' || valor === null) return false;
  return !isNaN(valor) && isFinite(valor);
};

// descargar archivo en el cliente (navegador)
export const descargarArchivoLocal = (contenido, nombre) => {
  const blob = new Blob([contenido], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombre;
  enlace.click();
  window.URL.revokeObjectURL(url);
};
