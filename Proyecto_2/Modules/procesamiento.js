/**
 * comunicación con el servidor - proyecto 2
 */

export const procesarArchivoEnServidor = async (archivo) => {
  const formData = new FormData();
  formData.append('archivoTxt', archivo);

  const res = await fetch('/api/procesar-archivo', { method: 'POST', body: formData });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'error al procesar');
  return data;
};

export const descargarDesdeServidor = (nombre) => {
  window.location.href = `/api/descargar/${nombre}`;
};
