const express = require('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res) => {
    res.json({
        mensaje: 'Hola desde el servidor'
    });
});

app.get('/Practica', (req, res) => {
    res.json({
        mensaje: 'Hola, mi nombre es Erick Daniel Arguello Cedeño y estoy en la materia de Desarrollo Basado en Plataformas'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
