// Funciones auxiliares para el juego

// Formatea el puntaje con ceros a la izquierda
export function formatScore(score) {
  return score.toString().padStart(6, '0');
}

// Limpia el nombre del jugador (elimina espacios extra, etc)
export function sanitizePlayerName(name) {
  return name.trim().toUpperCase().slice(0, 50);
}

// Genera un ID único simple
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Calcula si dos rectángulos colisionan (AABB)
export function checkCollision(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}

// Formatea una fecha para mostrar
export function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default {
  formatScore,
  sanitizePlayerName,
  generateId,
  checkCollision,
  formatDate
};
