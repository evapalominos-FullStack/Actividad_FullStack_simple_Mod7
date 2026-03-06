import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { Sequelize, DataTypes } from 'sequelize';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));


// 1. Conexión a la Base de Datos
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASS, 
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false // Para no ensuciar la consola
  }
);

// 2. Definición del Modelo
const Cliente = sequelize.define('Cliente', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true }
}, { timestamps: false });

// 3. Rutas
app.get('/clientes', async (req, res) => {
  try {
    const clientes = await Cliente.findAll();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/clientes', async (req, res) => {
  try {
    const nuevoCliente = await Cliente.create(req.body);
    res.status(201).json(nuevoCliente);
  } catch (error) {
    res.status(400).json({ error: "Error al crear: " + error.message });
  }
});

// 4. Sincronización e Inicio
const iniciar = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // Crea la tabla si no existe
    // Ruta para que el navegador no dé error al entrar a localhost:3000

  app.get('/', (req, res) => {
  res.send('<h1>Servidor Backend Funcionando</h1><p>Prueba <a href="/clientes">/clientes</a></p>');
});

    app.listen(3000, () => console.log('🚀 Servidor en http://localhost:3000'));
  } catch (error) {
    console.error('❌ Error de conexión:', error);
  }
};

iniciar();
