
-- Tabla de puntajes para Space Invaders
CREATE TABLE IF NOT EXISTS scores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  player_name VARCHAR(50) NOT NULL,
  score INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_score (score DESC),
  INDEX idx_created_at (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar algunos puntajes de ejemplo
INSERT INTO scores (player_name, score) VALUES
  ('PLAYER1', 1500),
  ('PLAYER2', 1200),
  ('PLAYER3', 1000),
  ('PLAYER4', 800),
  ('PLAYER5', 600);
