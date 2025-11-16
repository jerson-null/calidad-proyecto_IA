import { ENEMIES, COLORS, GAME_WIDTH } from '../utils/constants.js';

// Crea la formación de enemigos
export function createEnemies(k) {
  const enemies = [];
  const startX = (GAME_WIDTH - (ENEMIES.COLS - 1) * ENEMIES.SPACING_X) / 2;
  
  for (let row = 0; row < ENEMIES.ROWS; row++) {
    for (let col = 0; col < ENEMIES.COLS; col++) {
      const enemy = k.add([
        k.rect(ENEMIES.SIZE, ENEMIES.SIZE),
        k.pos(startX + col * ENEMIES.SPACING_X, ENEMIES.START_Y + row * ENEMIES.SPACING_Y),
        k.area(),
        k.anchor('center'),
        k.color(k.Color.fromHex(COLORS.ENEMY)),
        k.outline(2, k.Color.fromHex(COLORS.ENEMY)),
        {
          row,
          col,
          points: ENEMIES.POINTS
        },
        'enemy'
      ]);
      
      enemies.push(enemy);
    }
  }
  
  return enemies;
}

// Controla el movimiento de los enemigos
export function setupEnemyMovement(k, enemies) {
  let direction = 1; // 1 = derecha, -1 = izquierda
  let shouldMoveDown = false;
  
  k.onUpdate(() => {
    if (enemies.length === 0) return;
    
    // Mover enemigos
    const moveSpeed = ENEMIES.SPEED * k.dt();
    
    if (shouldMoveDown) {
      enemies.forEach(enemy => {
        enemy.pos.y += ENEMIES.MOVE_DOWN;
      });
      direction *= -1;
      shouldMoveDown = false;
    } else {
      enemies.forEach(enemy => {
        enemy.pos.x += moveSpeed * direction;
      });
      
      // Verificar si algún enemigo tocó el borde
      const leftmost = Math.min(...enemies.map(e => e.pos.x));
      const rightmost = Math.max(...enemies.map(e => e.pos.x));
      
      if (rightmost >= GAME_WIDTH - ENEMIES.SIZE / 2 || leftmost <= ENEMIES.SIZE / 2) {
        shouldMoveDown = true;
      }
    }
  });
}

// Enemigos disparan aleatoriamente
export function setupEnemyShooting(k, enemies, createEnemyBullet) {
  k.onUpdate(() => {
    enemies.forEach(enemy => {
      if (Math.random() < ENEMIES.SHOOT_CHANCE) {
        createEnemyBullet(enemy.pos.x, enemy.pos.y + ENEMIES.SIZE / 2);
      }
    });
  });
}

export default {
  createEnemies,
  setupEnemyMovement,
  setupEnemyShooting
};
