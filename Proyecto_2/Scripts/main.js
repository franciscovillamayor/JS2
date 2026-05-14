/**
 * lógica principal del proyecto 2
 */

import { mostrarMensaje, formatearTamano } from '../Modules/utilidades.js';
import { procesarArchivoEnServidor, descargarDesdeServidor } from '../Modules/procesamiento.js';

const estado = {
  archivo: null,
  nombreRes: null
};

const dom = {
  html: document.documentElement,
  botonTema: document.getElementById('boton-tema'),
  iconoTema: document.getElementById('icono-tema'),
  inputArchivo: document.getElementById('input-archivo'),
  dropZone: document.getElementById('drop-zone'),
  btnBrowse: document.getElementById('btn-browse'),
  infoArchivo: document.getElementById('info-archivo'),
  nombreTxt: document.getElementById('nombre-archivo-txt'),
  tamanoTxt: document.getElementById('tamano-archivo-txt'),
  btnQuitar: document.getElementById('btn-quitar-archivo'),
  btnProcesar: document.getElementById('btn-procesar'),
  msjEspera: document.getElementById('msj-espera'),
  seccionRes: document.getElementById('seccion-resultados'),
  resUtiles: document.getElementById('res-utiles-count'),
  resNoUtiles: document.getElementById('res-no-utiles-count'),
  resPorc: document.getElementById('res-porcentaje'),
  resFact: document.getElementById('res-factoriales-count'),
  listaTodos: document.getElementById('res-lista-todos'),
  listaFact: document.getElementById('res-lista-factoriales'),
  btnDescargar: document.getElementById('btn-descargar-resultado')
};

document.addEventListener('DOMContentLoaded', () => {
  // por defecto modo claro
  const t = localStorage.getItem('p2-tema') || 'light';
  aplicarTema(t);

  dom.botonTema.addEventListener('click', () => {
    const act = dom.html.getAttribute('data-bs-theme');
    aplicarTema(act === 'dark' ? 'light' : 'dark');
  });

  dom.btnBrowse.addEventListener('click', () => dom.inputArchivo.click());
  dom.inputArchivo.addEventListener('change', (e) => { if(e.target.files[0]) manejarArch(e.target.files[0]); });

  // eventos para arrastrar y soltar
  dom.dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dom.dropZone.querySelector('.upload-content').classList.add('border-primary');
    dom.dropZone.querySelector('.upload-content').style.backgroundColor = 'rgba(16, 185, 129, 0.05)';
  });

  dom.dropZone.addEventListener('dragleave', () => {
    dom.dropZone.querySelector('.upload-content').classList.remove('border-primary');
    dom.dropZone.querySelector('.upload-content').style.backgroundColor = '';
  });

  dom.dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dom.dropZone.querySelector('.upload-content').classList.remove('border-primary');
    dom.dropZone.querySelector('.upload-content').style.backgroundColor = '';
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      manejarArch(e.dataTransfer.files[0]);
    }
  });

  dom.btnQuitar.addEventListener('click', () => {
    estado.archivo = null;
    dom.inputArchivo.value = '';
    dom.dropZone.classList.remove('d-none');
    dom.infoArchivo.classList.add('d-none');
    dom.btnProcesar.disabled = true;
    dom.seccionRes.classList.add('d-none');
    dom.msjEspera.classList.remove('d-none');
  });

  dom.btnProcesar.addEventListener('click', iniciarProceso);
  dom.btnDescargar.addEventListener('click', () => {
    if(estado.nombreRes) descargarDesdeServidor(estado.nombreRes);
  });
});

const aplicarTema = (tema) => {
  dom.html.setAttribute('data-bs-theme', tema);
  dom.iconoTema.textContent = tema === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('p2-tema', tema);
};

const manejarArch = (arch) => {
  if(!arch.name.endsWith('.txt')) {
    mostrarMensaje('msj-validacion-2', 'solo archivos .txt permitidos', 'error');
    return;
  }
  estado.archivo = arch;
  dom.nombreTxt.textContent = arch.name;
  dom.tamanoTxt.textContent = formatearTamano(arch.size);
  dom.dropZone.classList.add('d-none');
  dom.infoArchivo.classList.remove('d-none');
  dom.btnProcesar.disabled = false;
};

async function iniciarProceso() {
  try {
    const data = await procesarArchivoEnServidor(estado.archivo);
    estado.nombreRes = data.archivoResultado;
    
    dom.msjEspera.classList.add('d-none');
    dom.seccionRes.classList.remove('d-none');
    dom.resUtiles.textContent = data.utilesCount;
    dom.resNoUtiles.textContent = data.noUtilesCount;
    dom.resPorc.textContent = data.porcentaje + '%';
    dom.resFact.textContent = data.factoriales.length;

    // mostrar todos los números ordenados ascendentemente
    dom.listaTodos.innerHTML = data.todosOrdenados.map(n => `<div class="num-chip">${n}</div>`).join('');
    
    // mostrar factoriales por separado
    dom.listaFact.innerHTML = data.factoriales.length > 0 
      ? data.factoriales.map(n => `<div class="num-chip border-success text-success">${n}</div>`).join('')
      : '<p class="text-muted extra-small">No se detectaron factoriales.</p>';
    
    mostrarMensaje('msj-validacion-2', 'Análisis completo generado con éxito', 'exito');
  } catch (e) {
    mostrarMensaje('msj-validacion-2', e.message, 'error');
  }
}
