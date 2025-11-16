import { GAME_WIDTH, GAME_HEIGHT, COLORS, SCENES } from '../utils/constants.js';
import { formatScore } from '../utils/helpers.js';
import { getTopScores } from '../apiClient.js';

// Escena de Leaderboard
export function createLeaderboardScene(k) {
  k.scene(SCENES.LEADERBOARD, async () => {
    // Fondo
    k.add([
      k.rect(GAME_WIDTH, GAME_HEIGHT),
      k.pos(0, 0),
      k.color(k.Color.fromHex(COLORS.BACKGROUND))
    ]);
    
    // Título
    k.add([
      k.text('TOP 10 MEJORES PUNTAJES', {
        size: 32,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 50),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.UI))
    ]);
    
    // Mensaje de carga
    const loadingText = k.add([
      k.text('Cargando...', {
        size: 20,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, GAME_HEIGHT / 2),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    // Obtener puntajes del servidor
    try {
      const scores = await getTopScores(10);
      
      // Eliminar mensaje de carga
      k.destroy(loadingText);
      
      if (scores.length === 0) {
        k.add([
          k.text('No hay puntajes aún', {
            size: 20,
            font: 'monospace'
          }),
          k.pos(GAME_WIDTH / 2, GAME_HEIGHT / 2),
          k.anchor('center'),
          k.color(k.Color.fromHex(COLORS.TEXT))
        ]);
      } else {
        // Mostrar puntajes
        scores.forEach((scoreData, index) => {
          const yPos = 120 + index * 35;
          
          // Posición
          k.add([
            k.text(`${index + 1}.`, {
              size: 18,
              font: 'monospace'
            }),
            k.pos(150, yPos),
            k.color(k.Color.fromHex(COLORS.TEXT))
          ]);
          
          // Nombre
          k.add([
            k.text(scoreData.player_name, {
              size: 18,
              font: 'monospace'
            }),
            k.pos(200, yPos),
            k.color(k.Color.fromHex(COLORS.TEXT_BRIGHT))
          ]);
          
          // Puntaje
          k.add([
            k.text(formatScore(scoreData.score), {
              size: 18,
              font: 'monospace'
            }),
            k.pos(GAME_WIDTH - 150, yPos),
            k.anchor('right'),
            k.color(k.Color.fromHex(COLORS.UI))
          ]);
        });
      }
    } catch (error) {
      k.destroy(loadingText);
      k.add([
        k.text('Error al cargar puntajes', {
          size: 20,
          font: 'monospace'
        }),
        k.pos(GAME_WIDTH / 2, GAME_HEIGHT / 2),
        k.anchor('center'),
        k.color(k.Color.fromHex(COLORS.ENEMY_BULLET))
      ]);
    }
    
    // Instrucciones para volver
    k.add([
      k.text('ENTER - VOLVER AL INICIO', {
        size: 18,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, GAME_HEIGHT - 50),
      k.anchor('center'),
      k.color(k.Color.fromHex(COLORS.TEXT))
    ]);
    
    // Volver al inicio
    k.onKeyPress('enter', () => {
      k.go(SCENES.START);
    });
  });
}

export default createLeaderboardScene;
