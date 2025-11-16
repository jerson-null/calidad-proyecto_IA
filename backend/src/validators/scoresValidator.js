// Valida los datos de un nuevo puntaje
export function validateScore(data) {
  const errors = [];
  
  // Validar nombre del jugador
  if (!data.player_name) {
    errors.push('El nombre del jugador es requerido');
  } else if (typeof data.player_name !== 'string') {
    errors.push('El nombre debe ser texto');
  } else if (data.player_name.trim().length === 0) {
    errors.push('El nombre no puede estar vacío');
  } else if (data.player_name.length > 50) {
    errors.push('El nombre no puede exceder 50 caracteres');
  }
  
  // Validar puntaje
  if (data.score === undefined || data.score === null) {
    errors.push('El puntaje es requerido');
  } else if (typeof data.score !== 'number') {
    errors.push('El puntaje debe ser un número');
  } else if (data.score < 0) {
    errors.push('El puntaje no puede ser negativo');
  } else if (!Number.isInteger(data.score)) {
    errors.push('El puntaje debe ser un número entero');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Valida el parámetro limit para consultas
export function validateLimit(limit) {
  if (!limit) return 10; // Valor por defecto
  
  const parsed = parseInt(limit, 10);
  
  if (isNaN(parsed) || parsed < 1) {
    return 10;
  }
  
  return Math.min(parsed, 100); // Máximo 100 registros
}
