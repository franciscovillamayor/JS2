/**
 * lógica principal del proyecto 1
 */

import { mostrarMensaje, esNumeroValido, descargarArchivoLocal } from '../Modules/utilidades.js';
import { guardarEnServidor } from '../Modules/procesamiento.js';

// estado de los datos
const estado = {
  numeros: [],
  limites: { min: 10, max: 20 }
};

// referencias al dom
const dom = {
  html: document.documentElement,
  botonTema: document.getElementById('boton-tema'),
  iconoTema: document.getElementById('icono-tema'),
  inputNumero: document.getElementById('input-numero'),
  btnAgregar: document.getElementById('btn-agregar'),
  listaNumeros: document.getElementById('lista-numeros'),
  contadorNumeros: document.getElementById('contador-numeros'),
  btnFinalizar: document.getElementById('btn-finalizar-1'),
  msjVacio: document.getElementById('msj-vacio')
};

// inicialización
document.addEventListener('DOMContentLoaded', () => {
  inicializarTema();
  configurarEventos();
});

// gestión del tema oscuro/claro
const inicializarTema = () => {
  // por defecto modo claro al entrar si no hay preferencia guardada
  const tema = localStorage.getItem('p1-tema') || 'light';
  aplicarTema(tema);
};

const aplicarTema = (tema) => {
  dom.html.setAttribute('data-bs-theme', tema);
  dom.iconoTema.textContent = tema === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('p1-tema', tema);
};

// configuración de escuchadores
const configurarEventos = () => {
  // alternar tema
  dom.botonTema.addEventListener('click', () => {
    const actual = dom.html.getAttribute('data-bs-theme');
    aplicarTema(actual === 'dark' ? 'light' : 'dark');
  });

  // añadir número
  dom.btnAgregar.addEventListener('click', agregarNumero);
  dom.inputNumero.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') agregarNumero();
  });

  // proceso final
  dom.btnFinalizar.addEventListener('click', ejecutarProcesoFinal);
};

// lógica de inserción
const agregarNumero = () => {
  const valor = dom.inputNumero.value.trim();

  if (valor === '') {
    mostrarMensaje('msj-validacion-1', 'por favor ingresa un número', 'aviso');
    return;
  }

  if (!esNumeroValido(valor)) {
    mostrarMensaje('msj-validacion-1', 'solo se aceptan valores numéricos', 'error');
    return;
  }

  if (estado.numeros.length >= estado.limites.max) {
    mostrarMensaje('msj-validacion-1', 'ya has alcanzado el máximo de 20 números', 'aviso');
    return;
  }

  estado.numeros.push(Number(valor));
  dom.inputNumero.value = '';
  actualizarInterfaz();
};

// actualización visual de la lista
const actualizarInterfaz = () => {
  dom.listaNumeros.innerHTML = '';
  
  if (estado.numeros.length > 0) {
    dom.msjVacio.classList.add('d-none');
    estado.numeros.forEach((n, index) => {
      const chip = document.createElement('div');
      chip.className = 'num-chip';
      chip.innerHTML = `
        <span>${n}</span>
        <span class="btn-close-sm" onclick="window.quitarNumero(${index})">✕</span>
      `;
      dom.listaNumeros.appendChild(chip);
    });
  } else {
    dom.msjVacio.classList.remove('d-none');
  }

  dom.contadorNumeros.textContent = estado.numeros.length;
  dom.btnFinalizar.disabled = estado.numeros.length < estado.limites.min;
};

// función global para remover números
window.quitarNumero = (index) => {
  estado.numeros.splice(index, 1);
  actualizarInterfaz();
};

// guardar y descargar
const ejecutarProcesoFinal = async () => {
  try {
    // descarga local inmediata
    const contenido = estado.numeros.join('\n');
    descargarArchivoLocal(contenido, 'reporte-numeros.txt');

    // envío al servidor
    const res = await guardarEnServidor(estado.numeros);
    mostrarMensaje('msj-validacion-1', res.mensaje, 'exito');
  } catch (error) {
    mostrarMensaje('msj-validacion-1', error.message, 'error');
  }
};
