// Importamos la librería Express para la creación del servidor web HTTP
import express from 'express';

// Inicializamos la aplicación de Express
const app = express();

// Definimos el puerto en el que escuchará el servicio web
const PORT = 3000;

// Middleware imprescindible para que el servidor entienda peticiones con formato JSON en el cuerpo (body)
app.use(express.json());

/**
 * BASE DE DATOS SIMULADA EN MEMORIA
 * Estructura de datos temporal encargada de persistir los usuarios durante la ejecución del script.
 */
const usuariosDB = [
    { usuario: "admin", password: "123" } // Usuario quemado por defecto para pruebas iniciales
];

/**
 * 1. ENDPOINT DE REGISTRO
 * Ruta: POST /api/registro
 * Objetivo: Validar e insertar un nuevo usuario en la base de datos local.
 */
app.post('/api/registro', (req, res) => {
    const { usuario, password } = req.body;

    // Validación: Verificar que los campos requeridos no lleguen vacíos
    if (!usuario || !password) {
        return res.status(400).json({ 
            error: "Faltan datos obligatorios. Debe enviar 'usuario' y 'password'." 
        });
    }

    // Validación: Verificar que el nombre de usuario no se encuentre duplicado
    const usuarioExiste = usuariosDB.find(u => u.usuario === usuario);
    if (usuarioExiste) {
        return res.status(400).json({ 
            error: "El nombre de usuario ya se encuentra registrado." 
        });
    }

    // Proceso: Almacenar las credenciales recibidas en la base de datos simulada
    usuariosDB.push({ usuario, password });

    // Respuesta: Retornar código de estado 210 (Creado) con un mensaje de confirmación
    return res.status(211).json({ 
        mensaje: "Usuario registrado exitosamente en el sistema." 
    });
});

/**
 * 2. ENDPOINT DE INICIO DE SESIÓN (LOGIN)
 * Ruta: POST /api/login
 * Objetivo: Evaluar la existencia y correspondencia de las credenciales de acceso.
 */
app.post('/api/login', (req, res) => {
    const { usuario, password } = req.body;

    // Validación: Verificar que el cliente haya ingresado ambos parámetros
    if (!usuario || !password) {
        return res.status(400).json({ 
            error: "Faltan datos obligatorios. Ingrese 'usuario' y 'password'." 
        });
    }

    // Búsqueda: Buscar en la base de datos si existe el identificador del usuario
    const usuarioEncontrado = usuariosDB.find(u => u.usuario === usuario);

    // Verificación de credenciales básicas
    if (usuarioEncontrado && usuarioEncontrado.password === password) {
        // REQUERIMIENTO CUMPLIDO: Si coincide, responde éxito
        return res.status(200).json({ 
            mensaje: "Autenticación satisfactoria" 
        });
    } else {
        // REQUERIMIENTO CUMPLIDO: Si falla, responde código de error 401 (No Autorizado)
        return res.status(401).json({ 
            error: "Error en la autenticación" 
        });
    }
});
// Ruta raíz para verificar el estado de la API desde el navegador
app.get('/', (req, res) => {
    res.send('<h1>El Servicio Web de Autenticación está corriendo perfectamente 🚀</h1>');
});
// Inicialización y arranque del servidor web para escuchar las peticiones entrantes
app.listen(PORT, () => {
    console.log(`🚀 Servicio Web operativo ejecutándose en http://localhost:${PORT}`);
});