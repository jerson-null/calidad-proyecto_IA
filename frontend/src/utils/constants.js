// Constantes del juego Space Invaders

// Dimensiones del canvas
export const GAME_WIDTH = 800;
export const GAME_HEIGHT = 600;

// Colores (estilo retro verde/negro/gris/blanco)
export const COLORS = {
  BACKGROUND: '#000000',
  PLAYER: '#00ff00',
  ENEMY: '#ffffff',
  BULLET: '#00ff00',
  ENEMY_BULLET: '#ff0000',
  TEXT: '#aaaaaa',
  TEXT_BRIGHT: '#ffffff',
  UI: '#00ff00'
};

// Jugador
export const PLAYER = {
  SPEED: 300,
  LIVES: 3,
  SHOOT_COOLDOWN: 0.3,
  SIZE: 30
};

// Enemigos
export const ENEMIES = {
  ROWS: 4,
  COLS: 8,
  SPACING_X: 70,
  SPACING_Y: 60,
  START_Y: 80,
  SPEED: 50,
  MOVE_DOWN: 30,
  SHOOT_CHANCE: 0.001,
  SIZE: 25,
  POINTS: 100
};

// Balas
export const BULLETS = {
  SPEED: 400,
  SIZE: 5
};

// API
export const API_URL = 'http://localhost:4000/api';

// Escenas
export const SCENES = {
  START: 'start',
  GAME: 'game',
  GAME_OVER: 'gameOver',
  LEADERBOARD: 'leaderboard'
};

export default {
  GAME_WIDTH,
  GAME_HEIGHT,
  COLORS,
  PLAYER,
  ENEMIES,
  BULLETS,
  API_URL,
  SCENES
};
