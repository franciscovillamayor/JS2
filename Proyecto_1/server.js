// importación de módulos necesarios para el proyecto 1
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// configuración de rutas base
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// cargar configuración local
const configPath = path.join(__dirname, 'config.json');
const configuracion = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

// inicialización de la aplicación
const app = express();
const puerto = configuracion.puerto || 3001;

// middlewares básicos
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ruta para servir el frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Pages', 'index.html'));
});

// api: guardar lista de números en un archivo txt
app.post('/api/guardar-numeros', (req, res) => {
  const { numeros } = req.body;

  // validación de datos en el servidor
  if (!numeros || !Array.isArray(numeros)) {
    return res.status(400).json({ error: 'formato de datos inválido' });
  }

  // validar límites según configuración
  const { minimoNumeros, maximoNumeros } = configuracion.limites;
  if (numeros.length < minimoNumeros || numeros.length > maximoNumeros) {
    return res.status(400).json({ error: `debe ingresar entre ${minimoNumeros} y ${maximoNumeros} números` });
  }

  try {
    // preparar contenido y ruta
    const contenido = numeros.join('\n');
    const nombreArchivo = `numeros-${Date.now()}.txt`;
    const rutaCarpeta = path.join(__dirname, configuracion.carpetaSubidas);
    const rutaArchivo = path.join(rutaCarpeta, nombreArchivo);

    // crear carpeta si no existe
    if (!fs.existsSync(rutaCarpeta)) {
      fs.mkdirSync(rutaCarpeta, { recursive: true });
    }

    // escribir archivo físicamente
    fs.writeFileSync(rutaArchivo, contenido);

    res.json({ 
      mensaje: 'archivo guardado con éxito en el servidor', 
      nombreArchivo 
    });
  } catch (error) {
    console.error('error al guardar:', error);
    res.status(500).json({ error: 'no se pudo guardar el archivo en el servidor' });
  }
});

// api: descargar archivo guardado
app.get('/api/descargar/:nombre', (req, res) => {
  const nombre = req.params.nombre;
  const ruta = path.join(__dirname, configuracion.carpetaSubidas, nombre);
  
  if (fs.existsSync(ruta)) {
    res.download(ruta);
  } else {
    res.status(404).json({ error: 'archivo no encontrado' });
  }
});

// inicio del servidor
app.listen(puerto, () => {
  console.log(`servidor de proyecto 1 corriendo en http://localhost:${puerto}`);
});
