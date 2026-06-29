const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdfController');

// Route POST pour recevoir le HTML et renvoyer le PDF
router.post('/generate', pdfController.generatePdfFromHtml);

module.exports = router;