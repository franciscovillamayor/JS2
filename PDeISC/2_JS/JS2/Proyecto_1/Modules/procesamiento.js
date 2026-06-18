/**
 * comunicación con el servidor del proyecto 1
 */

// enviar números al servidor para persistencia
export const guardarEnServidor = async (numeros) => {
  const respuesta = await fetch('/api/guardar-numeros', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numeros })
  });

  const data = await respuesta.json();
  if (!respuesta.ok) throw new Error(data.error || 'error en la petición');
  
  return data;
};

// descargar archivo almacenado en el servidor
export const descargarDesdeServidor = (nombre) => {
  window.location.href = `/api/descargar/${nombre}`;
};
