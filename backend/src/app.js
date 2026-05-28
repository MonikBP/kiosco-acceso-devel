const express = require('express');
const cors = require('cors');
require('dotenv').config();

const checkInRoutes = require('./routes/checkIn.routes');

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Backend del Kiosco de Acceso funcionando correctamente'
  });
});

app.use('/api', checkInRoutes);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});