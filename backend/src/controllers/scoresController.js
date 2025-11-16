import * as scoresService from '../services/scoresService.js';
import { validateScore, validateLimit } from '../validators/scoresValidator.js';

// POST /api/scores - Guardar nuevo puntaje
export async function createScore(req, res) {
  try {
    const { player_name, score } = req.body;
    
    // Validar datos de entrada
    const validation = validateScore({ player_name, score });
    if (!validation.isValid) {
      return res.status(400).json({
        error: 'Datos inválidos',
        details: validation.errors
      });
    }
    
    // Crear puntaje en la base de datos
    const newScore = await scoresService.createScore(
      player_name.trim(),
      score
    );
    
    res.status(201).json({
      message: 'Puntaje guardado exitosamente',
      data: newScore
    });
  } catch (error) {
    console.error('Error en createScore:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: error.message
    });
  }
}

// GET /api/scores?limit=10 - Obtener top puntajes
export async function getScores(req, res) {
  try {
    const limit = validateLimit(req.query.limit);
    const scores = await scoresService.getTopScores(limit);
    
    res.status(200).json({
      data: scores,
      count: scores.length
    });
  } catch (error) {
    console.error('Error en getScores:', error);
    res.status(500).json({
      error: 'Error del servidor',
      message: error.message
    });
  }
}

// GET /api/health - Verificar estado del servidor
export async function healthCheck(req, res) {
  try {
    const health = await scoresService.checkHealth();
    const statusCode = health.status === 'ok' ? 200 : 503;
    
    res.status(statusCode).json({
      status: health.status,
      timestamp: new Date().toISOString(),
      database: health.database,
      message: health.message || 'Sistema operativo'
    });
  } catch (error) {
    res.status(503).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      message: error.message
    });
  }
}
