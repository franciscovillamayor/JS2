# Sistema de Procesamiento Numérico Profesional

Este repositorio contiene dos proyectos independientes desarrollados con **Node.js**, **ES Modules** y tecnologías web nativas. Ambos proyectos comparten una estética profesional, responsiva y minimalista con soporte para modo claro y oscuro.

## 📂 Estructura del Repositorio

El proyecto está dividido en dos aplicaciones autónomas:

### 1. Proyecto 1: Generación de Datos (Violeta)
- **Funcionalidad**: Permite el ingreso de 10 a 20 números (enteros o decimales).
- **Acciones**: Visualización en tiempo real, descarga local y guardado en servidor.
- **Puerto**: `3001`

### 2. Proyecto 2: Análisis Matemático (Verde)
- **Funcionalidad**: Análisis de archivos `.txt`.
- **Procesamiento**:
  - Filtrado de números útiles (primer y último dígito iguales, >1 cifra).
  - Detección de factoriales sobre la lista completa.
  - Ordenamiento ascendente automático.
  - Cálculo de porcentaje de eficiencia y contadores.
- **Puerto**: `3002`

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express, Multer.
- **Frontend**: HTML5, CSS3 (Variables nativas), Bootstrap 5, JavaScript Vanilla (ES Modules).
- **Diseño**: Responsivo, transiciones suaves, paletas de alto contraste.

## 🚀 Instalación y Uso

1. Clonar el repositorio.
2. Para cada proyecto (`Proyecto_1` y `Proyecto_2`):
   ```bash
   cd Nombre_Del_Proyecto
   npm install
   npm start
   ```
3. Acceder a las direcciones locales indicadas en la consola.

## 📝 Características Técnicas
- **Arquitectura Modular**: Lógica separada en módulos reutilizables.
- **Validación Dual**: Control de datos tanto en cliente como en servidor.
- **Persistencia**: Los archivos se almacenan físicamente en la carpeta `/uploads` de cada proyecto.
- **Legibilidad**: Contraste garantizado en modo oscuro y claro.
