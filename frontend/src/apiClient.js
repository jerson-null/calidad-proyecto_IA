import { API_URL } from './utils/constants.js';

// Cliente para comunicarse con el backend

// Envía un nuevo puntaje al servidor
export async function submitScore(playerName, score) {
  try {
    const response = await fetch(`${API_URL}/scores`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        player_name: playerName,
        score: score
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Error al enviar puntaje');
    }
    
    return data;
  } catch (error) {
    console.error('Error al enviar puntaje:', error);
    throw error;
  }
}

// Obtiene el top de puntajes del servidor
export async function getTopScores(limit = 10) {
  try {
    const response = await fetch(`${API_URL}/scores?limit=${limit}`);
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Error al obtener puntajes');
    }
    
    return data.data || [];
  } catch (error) {
    console.error('Error al obtener puntajes:', error);
    return [];
  }
}

// Verifica el estado del servidor
export async function checkHealth() {
  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error al verificar salud del servidor:', error);
    return { status: 'error', message: error.message };
  }
}

export default {
  submitScore,
  getTopScores,
  checkHealth
};
