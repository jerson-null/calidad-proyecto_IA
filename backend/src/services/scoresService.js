import pool from '../config/database.js';

// Crea un nuevo puntaje en la base de datos
export async function createScore(playerName, score) {
  try {
    const [result] = await pool.query(
      'INSERT INTO scores (player_name, score) VALUES (?, ?)',
      [playerName, score]
    );
    
    return {
      id: result.insertId,
      player_name: playerName,
      score: score
    };
  } catch (error) {
    console.error('Error al crear puntaje:', error);
    throw new Error('Error al guardar el puntaje en la base de datos');
  }
}

// Obtiene los mejores puntajes con límite
export async function getTopScores(limit = 10) {
  try {
    const [rows] = await pool.query(
      'SELECT id, player_name, score, created_at FROM scores ORDER BY score DESC, created_at ASC LIMIT ?',
      [limit]
    );
    
    return rows;
  } catch (error) {
    console.error('Error al obtener puntajes:', error);
    throw new Error('Error al obtener los puntajes de la base de datos');
  }
}

// Verifica el estado de la conexión a la base de datos
export async function checkHealth() {
  try {
    await pool.query('SELECT 1');
    return { status: 'ok', database: 'connected' };
  } catch (error) {
    return { status: 'error', database: 'disconnected', message: error.message };
  }
}
