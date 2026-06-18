/**
 * utilidades generales - proyecto 2
 */

export const mostrarMensaje = (id, texto, tipo = 'info') => {
  const el = document.getElementById(id);
  if (!el) return;
  const clases = { error: 'alert-danger', exito: 'alert-success', info: 'alert-info', aviso: 'alert-warning' };
  el.innerHTML = `<div class="alert ${clases[tipo]} alert-dismissible fade show border-0 shadow-sm"><small>${texto}</small><button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
};

export const formatearTamano = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024, sizes = ['Bytes', 'KB', 'MB'], i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
