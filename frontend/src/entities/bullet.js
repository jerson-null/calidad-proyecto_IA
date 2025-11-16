import { BULLETS, COLORS, GAME_HEIGHT } from '../utils/constants.js';

// Crea una bala del jugador
export function createBullet(k, x, y) {
  const bullet = k.add([
    k.rect(BULLETS.SIZE, BULLETS.SIZE * 2),
    k.pos(x, y),
    k.area(),
    k.anchor('center'),
    k.color(k.Color.fromHex(COLORS.BULLET)),
    k.move(k.UP, BULLETS.SPEED),
    k.offscreen({ destroy: true }),
    'bullet'
  ]);
  
  return bullet;
}

// Crea una bala enemiga
export function createEnemyBullet(k, x, y) {
  const bullet = k.add([
    k.rect(BULLETS.SIZE, BULLETS.SIZE * 2),
    k.pos(x, y),
    k.area(),
    k.anchor('center'),
    k.color(k.Color.fromHex(COLORS.ENEMY_BULLET)),
    k.move(k.DOWN, BULLETS.SPEED * 0.5),
    k.offscreen({ destroy: true }),
    'enemyBullet'
  ]);
  
  return bullet;
}

// Configura las colisiones de las balas
export function setupBulletCollisions(k, enemies, onEnemyHit, onPlayerHit) {
  // Balas del jugador vs enemigos
  k.onCollide('bullet', 'enemy', (bullet, enemy) => {
    k.destroy(bullet);
    k.destroy(enemy);
    
    // Remover del array de enemigos
    const index = enemies.indexOf(enemy);
    if (index > -1) {
      enemies.splice(index, 1);
    }
    
    onEnemyHit(enemy.points);
  });
  
  // Balas enemigas vs jugador
  k.onCollide('enemyBullet', 'player', (bullet, player) => {
    k.destroy(bullet);
    onPlayerHit();
  });
}

export default {
  createBullet,
  createEnemyBullet,
  setupBulletCollisions
};
