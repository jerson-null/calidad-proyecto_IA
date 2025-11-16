import { GAME_WIDTH, GAME_HEIGHT, COLORS, SCENES } from '../utils/constants.js';
import { sanitizePlayerName } from '../utils/helpers.js';

// Escena de inicio con formulario de nombre
export function createStartScene(k) {
  k.scene(SCENES.START, () => {
    let playerName = '';
    
    // Fondo
    k.add([
      k.rect(GAME_WIDTH, GAME_HEIGHT),
      k.pos(0, 0),
      k.color(k.Color.fromHex(COLORS.BACKGROUND))
    ]);
    
    // Título
    k.add([
      k.text('SPACE INVADERS', {
        size: 48,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 150),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.UI))
    ]);
    
    // Instrucciones
    k.add([
      k.text('INGRESA TU NOMBRE:', {
        size: 24,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 250),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT_BRIGHT))
    ]);
    
    // Campo de nombre (simulado)
    const nameDisplay = k.add([
      k.text('_', {
        size: 32,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 320),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.UI))
    ]);
    
    // Instrucciones de controles
    k.add([
      k.text('CONTROLES:', {
        size: 18,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 420),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    k.add([
      k.text('MOVER: ← → o A/D\nDISPARAR: ESPACIO', {
        size: 16,
        font: 'monospace',
        align: 'center'
      }),
      k.pos(GAME_WIDTH / 2, 460),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    // Capturar teclas para el nombre
    k.onCharInput((ch) => {
      if (playerName.length < 15) {
        playerName += ch.toUpperCase();
        nameDisplay.text = playerName + '_';
      }
    });
    
    // Borrar con backspace
    k.onKeyPress('backspace', () => {
      if (playerName.length > 0) {
        playerName = playerName.slice(0, -1);
        nameDisplay.text = playerName + '_';
      }
    });
    
    // Comenzar juego con Enter
    k.onKeyPress('enter', () => {
      const finalName = sanitizePlayerName(playerName) || 'PLAYER';
      k.go(SCENES.GAME, { playerName: finalName });
    });
  });
}

export default createStartScene;
