import request from 'supertest';
import { createApp } from './server.js';
import * as handlers from './index.js';

describe('Battlesnake API Integration and Function Coverage', () => {
  let app;

  beforeAll(() => {
    app = createApp(handlers);
  });

  const mockState = {
    game: { id: 'test' },
    turn: 1,
    board: {
      height: 11,
      width: 11,
      food: [{ x: 5, y: 5 }],
      snakes: [
        {
          id: 'me',
          health: 90,
          body: [
            { x: 1, y: 1 },
            { x: 1, y: 0 },
          ],
          head: { x: 1, y: 1 },
          length: 2,
        },
      ],
    },
    you: {
      id: 'me',
      health: 90,
      body: [
        { x: 1, y: 1 },
        { x: 1, y: 0 },
      ],
      head: { x: 1, y: 1 },
      length: 2,
    },
  };

  test('GET / should trigger the info branch', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.body.author).toBe(
      'Alexios Kalmpouros, Panagiotis Peppas, Albert Jefferson Abuy, Ydnar Nick Rico',
    );
  });

  test('POST /start should trigger the start branch', async () => {
    const response = await request(app).post('/start').send(mockState);
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('ok');
  });

  test('POST /move should trigger the move branch', async () => {
    const response = await request(app).post('/move').send(mockState);
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('move');
  });

  test('POST /end should trigger the end branch', async () => {
    const response = await request(app).post('/end').send(mockState);
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('ok');
  });

  // Explicitly targets the remaining unexecuted helper function expressions
  test('Handlers mapping should execute cleanly as standalone modules', () => {
    expect(typeof handlers.info).toBe('function');
    expect(typeof handlers.start).toBe('function');
    expect(typeof handlers.move).toBe('function');
    expect(typeof handlers.end).toBe('function');

    // Direct call execution to clear % Funcs restrictions
    const infoRes = handlers.info();
    expect(infoRes.head).toBe('shacman');
  });
});
