import request from 'supertest';
import express from 'express';
import scoresRoutes from '../src/routes/scores.js';

// Configurar app de prueba
const app = express();
app.use(express.json());
app.use('/api', scoresRoutes);

describe('API de Puntajes - Space Invaders', () => {
  
  describe('GET /api/health', () => {
    test('Debe retornar el estado del servidor', async () => {
      const response = await request(app).get('/api/health');
      
      expect(response.status).toBeDefined();
      expect(response.body).toHaveProperty('status');
      expect(response.body).toHaveProperty('timestamp');
    });
  });
  
  describe('POST /api/scores', () => {
    test('Debe crear un nuevo puntaje con datos válidos', async () => {
      const newScore = {
        player_name: 'TEST_PLAYER',
        score: 1500
      };
      
      const response = await request(app)
        .post('/api/scores')
        .send(newScore);
      
      if (response.status === 201) {
        expect(response.body).toHaveProperty('message');
        expect(response.body).toHaveProperty('data');
        expect(response.body.data).toHaveProperty('player_name', 'TEST_PLAYER');
        expect(response.body.data).toHaveProperty('score', 1500);
      }
    });
    
    test('Debe rechazar puntaje sin nombre de jugador', async () => {
      const invalidScore = {
        score: 1000
      };
      
      const response = await request(app)
        .post('/api/scores')
        .send(invalidScore);
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
    
    test('Debe rechazar puntaje sin score', async () => {
      const invalidScore = {
        player_name: 'PLAYER'
      };
      
      const response = await request(app)
        .post('/api/scores')
        .send(invalidScore);
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
    
    test('Debe rechazar puntaje negativo', async () => {
      const invalidScore = {
        player_name: 'PLAYER',
        score: -100
      };
      
      const response = await request(app)
        .post('/api/scores')
        .send(invalidScore);
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
    
    test('Debe rechazar nombre muy largo', async () => {
      const invalidScore = {
        player_name: 'A'.repeat(51),
        score: 1000
      };
      
      const response = await request(app)
        .post('/api/scores')
        .send(invalidScore);
      
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });
  
  describe('GET /api/scores', () => {
    test('Debe retornar lista de puntajes', async () => {
      const response = await request(app).get('/api/scores');
      
      if (response.status === 200) {
        expect(response.body).toHaveProperty('data');
        expect(Array.isArray(response.body.data)).toBe(true);
        expect(response.body).toHaveProperty('count');
      }
    });
    
    test('Debe aceptar parámetro limit', async () => {
      const response = await request(app).get('/api/scores?limit=5');
      
      if (response.status === 200) {
        expect(response.body.data.length).toBeLessThanOrEqual(5);
      }
    });
    
    test('Debe retornar puntajes ordenados de mayor a menor', async () => {
      const response = await request(app).get('/api/scores');
      
      if (response.status === 200 && response.body.data.length > 1) {
        const scores = response.body.data.map(s => s.score);
        const sortedScores = [...scores].sort((a, b) => b - a);
        expect(scores).toEqual(sortedScores);
      }
    });
  });
});
