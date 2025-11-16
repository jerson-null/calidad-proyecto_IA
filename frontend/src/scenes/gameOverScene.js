import { GAME_WIDTH, GAME_HEIGHT, COLORS, SCENES } from '../utils/constants.js';
import { formatScore } from '../utils/helpers.js';

// Escena de Game Over
export function createGameOverScene(k) {
  k.scene(SCENES.GAME_OVER, ({ playerName, score, victory }) => {
    // Fondo
    k.add([
      k.rect(GAME_WIDTH, GAME_HEIGHT),
      k.pos(0, 0),
      k.color(k.Color.fromHex(COLORS.BACKGROUND))
    ]);
    
    // Título principal
    const mainTitle = victory ? 'VICTORIA!' : 'GAME OVER';
    const titleColor = victory ? COLORS.UI : COLORS.ENEMY_BULLET;
    
    k.add([
      k.text(mainTitle, {
        size: 56,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 150),
      k.anchor('center'),
      k.color(k.Color.fromHex(titleColor))
    ]);
    
    // Nombre del jugador
    k.add([
      k.text(playerName, {
        size: 28,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 230),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT_BRIGHT))
    ]);
    
    // Puntaje final
    k.add([
      k.text('PUNTAJE FINAL', {
        size: 20,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 290),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    k.add([
      k.text(formatScore(score), {
        size: 48,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 340),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.UI))
    ]);
    
    // Opciones
    k.add([
      k.text('ENTER - JUGAR DE NUEVO', {
        size: 20,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 430),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT_BRIGHT))
    ]);
    
    k.add([
      k.text('L - VER LEADERBOARD', {
        size: 20,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 470),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    // Reiniciar con Enter
    k.onKeyPress('enter', () => {
      k.go(SCENES.START);
    });
    
    // Ver leaderboard con L
    k.onKeyPress('l', () => {
      k.go(SCENES.LEADERBOARD);
    });
  });
}

export default createGameOverScene;
