const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1. IMPORT DES ROUTES (Ok)
const pdfRoutes = require('./routes/pdfRoutes');

// 2. MIDDLEWARES (DOIT ÊTRE PLACÉ ICI, TOUT EN HAUT)
app.use(express.json());

// 3. CONNEXION DES ROUTES (APRÈS le middleware json)
app.use('/api/pdf', pdfRoutes);

// Route Health check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`Microservice démarré sur le port ${PORT}`);
});