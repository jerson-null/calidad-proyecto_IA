import { GAME_WIDTH, GAME_HEIGHT, COLORS, PLAYER, SCENES } from '../utils/constants.js';
import { formatScore } from '../utils/helpers.js';
import { createPlayer, setupPlayerControls } from '../entities/player.js';
import { createEnemies, setupEnemyMovement, setupEnemyShooting } from '../entities/enemy.js';
import { createBullet, createEnemyBullet, setupBulletCollisions } from '../entities/bullet.js';
import { submitScore } from '../apiClient.js';

// Escena principal del juego
export function createGameScene(k) {
  k.scene(SCENES.GAME, ({ playerName }) => {
    // Estado del juego
    let score = 0;
    let lives = PLAYER.LIVES;
    let isGameOver = false;
    
    // Fondo
    k.add([
      k.rect(GAME_WIDTH, GAME_HEIGHT),
      k.pos(0, 0),
      k.color(k.Color.fromHex(COLORS.BACKGROUND))
    ]);
    
    // UI - Puntaje
    const scoreText = k.add([
      k.text(`SCORE: ${formatScore(score)}`, {
        size: 20,
        font: 'monospace'
      }),
      k.pos(20, 20),
      k.color(k.Color.fromHex(COLORS.UI)),
      k.fixed()
    ]);
    
    // UI - Vidas
    const livesText = k.add([
      k.text(`LIVES: ${lives}`, {
        size: 20,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH - 20, 20),
      k.anchor('topright'),
      k.color(k.Color.fromHex(COLORS.UI)),
      k.fixed()
    ]);
    
    // UI - Nombre del jugador
    k.add([
      k.text(playerName, {
        size: 16,
        font: 'monospace'
      }),
      k.pos(GAME_WIDTH / 2, 20),
      k.anchor('top'),
      k.color(k.Color.fromHex(COLORS.TEXT)),
      k.fixed()
    ]);
    
    // Crear jugador
    const player = createPlayer(k);
    
    // Crear enemigos
    const enemies = createEnemies(k);
    
    // Función para crear balas del jugador
    const shootBullet = (x, y) => {
      createBullet(k, x, y);
    };
    
    // Función para crear balas enemigas
    const shootEnemyBullet = (x, y) => {
      createEnemyBullet(k, x, y);
    };
    
    // Configurar controles del jugador
    setupPlayerControls(k, player, shootBullet);
    
    // Configurar movimiento de enemigos
    setupEnemyMovement(k, enemies);
    
    // Configurar disparos de enemigos
    setupEnemyShooting(k, enemies, shootEnemyBullet);
    
    // Manejar cuando un enemigo es eliminado
    const handleEnemyHit = (points) => {
      if (isGameOver) return;
      score += points;
      scoreText.text = `SCORE: ${formatScore(score)}`;
      
      // Victoria si todos los enemigos fueron eliminados
      if (enemies.length === 0) {
        endGame(true);
      }
    };
    
    // Manejar cuando el jugador es golpeado
    const handlePlayerHit = () => {
      if (isGameOver) return;
      
      lives--;
      livesText.text = `LIVES: ${lives}`;
      
      // Game over si no quedan vidas
      if (lives <= 0) {
        endGame(false);
      }
    };
    
    // Configurar colisiones de balas
    setupBulletCollisions(k, enemies, handleEnemyHit, handlePlayerHit);
    
    // Verificar si enemigos llegaron abajo
    k.onUpdate(() => {
      if (isGameOver) return;
      
      enemies.forEach(enemy => {
        if (enemy.pos.y > GAME_HEIGHT - 100) {
          endGame(false);
        }
      });
    });
    
    // Finalizar el juego
    async function endGame(victory) {
      if (isGameOver) return;
      isGameOver = true;
      
      // Enviar puntaje al backend
      try {
        await submitScore(playerName, score);
      } catch (error) {
        console.error('Error al enviar puntaje:', error);
      }
      
      // Ir a pantalla de game over
      k.wait(1, () => {
        k.go(SCENES.GAME_OVER, { 
          playerName, 
          score, 
          victory 
        });
      });
    }
  });
}

export default createGameScene;
