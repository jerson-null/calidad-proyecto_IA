import kaboom from '../node_modules/kaboom/dist/kaboom.mjs';
import { GAME_WIDTH, GAME_HEIGHT, COLORS, SCENES } from './utils/constants.js';
import { createStartScene } from './scenes/startScene.js';
import { createGameScene } from './scenes/gameScene.js';
import { createGameOverScene } from './scenes/gameOverScene.js';
import { createLeaderboardScene } from './scenes/leaderboardScene.js';

// Inicializar Kaboom
const k = kaboom({
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  background: COLORS.BACKGROUND,
  font: 'monospace',
  canvas: document.querySelector('canvas'),
  crisp: true,
  stretch: false,
  letterbox: true
});

// Registrar todas las escenas
createStartScene(k);
createGameScene(k);
createGameOverScene(k);
createLeaderboardScene(k);

// Comenzar en la escena de inicio
k.go(SCENES.START);

console.log('🎮 Space Invaders iniciado correctamente');
