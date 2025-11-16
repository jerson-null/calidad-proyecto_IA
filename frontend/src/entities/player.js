import { PLAYER, COLORS, GAME_WIDTH } from '../utils/constants.js';

// Crea la entidad del jugador
export function createPlayer(k) {
  const player = k.add([
    k.rect(PLAYER.SIZE, PLAYER.SIZE),
    k.pos(GAME_WIDTH / 2, 550),
    k.area(),
    k.anchor('center'),
    k.color(k.Color.fromHex(COLORS.PLAYER)),
    k.outline(2, k.Color.fromHex(COLORS.PLAYER)),
    {
      speed: PLAYER.SPEED,
      canShoot: true,
      shootCooldown: PLAYER.SHOOT_COOLDOWN
    },
    'player'
  ]);
  
  return player;
}

// Controles del jugador
export function setupPlayerControls(k, player, createBullet) {
  // Movimiento con flechas
  k.onKeyDown('left', () => {
    if (player.pos.x > PLAYER.SIZE / 2) {
      player.pos.x -= player.speed * k.dt();
    }
  });
  
  k.onKeyDown('right', () => {
    if (player.pos.x < GAME_WIDTH - PLAYER.SIZE / 2) {
      player.pos.x += player.speed * k.dt();
    }
  });
  
  // Movimiento con A/D
  k.onKeyDown('a', () => {
    if (player.pos.x > PLAYER.SIZE / 2) {
      player.pos.x -= player.speed * k.dt();
    }
  });
  
  k.onKeyDown('d', () => {
    if (player.pos.x < GAME_WIDTH - PLAYER.SIZE / 2) {
      player.pos.x += player.speed * k.dt();
    }
  });
  
  // Disparo con espacio
  k.onKeyPress('space', () => {
    if (player.canShoot) {
      createBullet(player.pos.x, player.pos.y - PLAYER.SIZE / 2);
      player.canShoot = false;
      
      k.wait(player.shootCooldown, () => {
        player.canShoot = true;
      });
    }
  });
}

export default {
  createPlayer,
  setupPlayerControls
};
