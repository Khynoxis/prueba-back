// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Para poder probar un POST luego si quieres
app.use(express.json());

// Endpoint simple para probar
app.get('/', (req, res) => {
  res.send('Hola, estoy vivo en internet 😎');
});

// Otro endpoint para probar JSON
app.get('/status', (req, res) => {
  res.json({
    ok: true,
    mensaje: 'Backend de prueba funcionando',
    fecha: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
