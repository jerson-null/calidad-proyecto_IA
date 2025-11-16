import express from 'express';
import * as scoresController from '../controllers/scoresController.js';

const router = express.Router();

// Ruta para crear un nuevo puntaje
router.post('/scores', scoresController.createScore);

// Ruta para obtener los mejores puntajes
router.get('/scores', scoresController.getScores);

// Ruta para verificar el estado del servidor
router.get('/health', scoresController.healthCheck);

export default router;
