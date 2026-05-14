// importación de módulos necesarios para el proyecto 2
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';

// configuración de rutas base
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// cargar configuración local
const configPath = path.join(__dirname, 'config.json');
const configuracion = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

// inicialización de express
const app = express();
const puerto = configuracion.puerto || 3002;

// configuración de multer para recepción de archivos
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, configuracion.carpetaSubidas);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'subida-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname) !== '.txt') {
      return cb(new Error('solo se permiten archivos .txt'), false);
    }
    cb(null, true);
  }
});

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ruta para el frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Pages', 'index.html'));
});

// api: procesar archivo txt subido
app.post('/api/procesar-archivo', upload.single('archivoTxt'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'archivo no recibido' });

  try {
    const data = fs.readFileSync(req.file.path, 'utf-8');
    const lineas = data.split(/\r?\n/).filter(l => l.trim() !== '');
    
    // obtener todos los números (permitiendo decimales)
    const numeros = lineas.map(l => {
      const n = parseFloat(l.trim().replace(',', '.'));
      if (isNaN(n)) throw new Error('el archivo contiene caracteres no numéricos');
      return n;
    });

    // lógica de filtrado: números que inician y terminan igual
    // se quitan puntos y comas para comparar solo los dígitos extremos
    const utiles = numeros.filter(n => {
      const s = n.toString().replace('.', '').replace('-', '');
      return s.length > 1 && s[0] === s[s.length - 1];
    });

    const noUtilesCount = numeros.length - utiles.length;
    const porcentajeUtiles = ((utiles.length / numeros.length) * 100).toFixed(2);
    
    // lista de todos los números ordenados ascendentemente
    const todosOrdenados = [...numeros].sort((a, b) => a - b);

    // detección de factoriales de TODA la lista
    const esFactorial = (num) => {
      if (num < 1) return false;
      let f = 1, i = 1;
      while (f < num) { i++; f *= i; }
      return f === num;
    };
    const factoriales = numeros.filter(esFactorial);

    // generar archivo de resultados detallado
    const nombreRes = `analisis-completo-${Date.now()}.txt`;
    const rutaRes = path.join(__dirname, configuracion.carpetaSubidas, nombreRes);
    const textoRes = `REPORTE DE PROCESAMIENTO DETALLADO - PROYECTO 2\n\n` +
      `Total de números: ${numeros.length}\n` +
      `Números útiles (igual inicio/fin, >1 cifra): ${utiles.length}\n` +
      `Números no útiles: ${noUtilesCount}\n` +
      `Porcentaje de utilidad: ${porcentajeUtiles}%\n` +
      `Factoriales encontrados: ${factoriales.length > 0 ? factoriales.join(', ') : 'ninguno'}\n\n` +
      `Todos los números (ordenados): ${todosOrdenados.join(', ')}`;

    fs.writeFileSync(rutaRes, textoRes);

    res.json({
      todosOrdenados,
      utilesCount: utiles.length,
      noUtilesCount: noUtilesCount,
      porcentaje: porcentajeUtiles,
      factoriales,
      archivoResultado: nombreRes
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// api: descarga
app.get('/api/descargar/:nombre', (req, res) => {
  const ruta = path.join(__dirname, configuracion.carpetaSubidas, req.params.nombre);
  if (fs.existsSync(ruta)) res.download(ruta);
  else res.status(404).send('no encontrado');
});

// inicio
app.listen(puerto, () => {
  console.log(`servidor de proyecto 2 corriendo en http://localhost:${puerto}`);
});
