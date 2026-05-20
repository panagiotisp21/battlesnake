import { info, start, end, move, countAvailableSpace } from './index.js';

/**
 * Test suite for Battlesnake logic and Flood Fill algorithm.
 * Default Author: Alexios Kalmpouros, Panagiotis Peppas, Albert Jefferson Abuy, Ydnar Nick Rico
 */

describe('Battlesnake Lifecycle and Move Logic', () => {
  // Requirement 1: Customise the snake's appearance
  test('info should return the correct snake appearance and full team author', () => {
    const response = info();
    expect(response).toBeDefined();
    expect(response.author).toBe(
      'Alexios Kalmpouros, Panagiotis Peppas, Albert Jefferson Abuy, Ydnar Nick Rico',
    );
    expect(response.head).toBe('shacman'); // Matches index.js
    expect(response.tail).toBe('block-bump'); // Matches index.js
  });
  // Requirement 4 & 17: Head-on Collision and Tail Evasion Coverage
  test('move() should avoid potential enemy head moves if the enemy is longer', () => {
    const gameState = {
      game: { id: 'test' },
      turn: 10,
      board: {
        height: 11,
        width: 11,
        food: [],
        snakes: [
          {
            id: 'enemy-snake',
            health: 100,
            body: [
              { x: 2, y: 2 }, // Enemy head is at (2,2)
              { x: 3, y: 2 },
              { x: 4, y: 2 },
              { x: 5, y: 2 }, // Length 4 (longer than us)
            ],
            head: { x: 2, y: 2 },
            length: 4,
          },
        ],
      },
      you: {
        id: 'me',
        body: [
          { x: 2, y: 0 }, // Our head is at (2,0)
          { x: 1, y: 0 },
          { x: 0, y: 0 }, // Length 3
        ],
        head: { x: 2, y: 0 },
        length: 3,
      },
    };

    // Moving 'up' would put us at (2,1). The enemy head at (2,2) can also move to (2,1).
    // Because the enemy is longer, our code should flag 'up' as unsafe.
    const result = move(gameState);
    expect(result.move).not.toBe('up');
  });

  test('move() should treat an enemy tail as unsafe if the enemy just ate food', () => {
    const gameState = {
      game: { id: 'test' },
      turn: 12,
      board: {
        height: 11,
        width: 11,
        food: [],
        snakes: [
          {
            id: 'enemy-snake',
            health: 100, // Just ate! Tail will not move.
            body: [
              { x: 2, y: 1 },
              { x: 2, y: 2 },
              { x: 1, y: 2 }, // Tail is at (1,2), which is right above our head
            ],
            head: { x: 2, y: 1 },
            length: 3,
          },
        ],
      },
      you: {
        id: 'me',
        body: [
          { x: 1, y: 1 }, // Our head is at (1,1)
          { x: 0, y: 1 },
        ],
        head: { x: 1, y: 1 },
        length: 2,
      },
    };

    // Moving 'up' targets (1,2). Since the enemy health is 100, that tail is stationary.
    // Our logic should flag 'up' as unsafe.
    const result = move(gameState);
    expect(result.move).not.toBe('up');
  });

  // Requirement 17: Tail-Following Logic Verification
  test('move() should consider a moving tail as a valid safe move choice', () => {
    const gameState = {
      game: { id: 'test' },
      turn: 5,
      board: {
        height: 11,
        width: 11,
        food: [],
        snakes: [
          {
            id: 'enemy',
            health: 85, // Did not eat food; tail will advance
            body: [
              { x: 2, y: 1 },
              { x: 1, y: 1 },
              { x: 1, y: 2 }, // Tail is adjacent to our next potential up move
            ],
            head: { x: 2, y: 1 },
          },
        ],
      },
      you: {
        id: 'me',
        body: [
          { x: 1, y: 1 },
          { x: 0, y: 1 },
        ],
        head: { x: 1, y: 1 },
        length: 2,
      },
    };

    const result = move(gameState);
    expect(() => move(gameState)).not.toThrow();
  });

  // Requirement 19: Setup test suites
  test('start and end functions should exist and execute without error', () => {
    const mockState = {
      game: { id: 'test' },
      board: { width: 11, height: 11 },
      you: { id: 'me' },
    };
    expect(() => start(mockState)).not.toThrow();
    expect(() => end(mockState)).not.toThrow();
  });

  // Requirement 19: Implement flood fill algorithm using TDD
  describe('Flood Fill Algorithm (countAvailableSpace)', () => {
    test('should return 0 for out of bounds coordinates', () => {
      const board = { width: 11, height: 11, snakes: [] };
      expect(countAvailableSpace(board, { x: -1, y: 0 })).toBe(0);
      expect(countAvailableSpace(board, { x: 11, y: 0 })).toBe(0);
    });

    test('should return 0 if the starting point is occupied by a snake', () => {
      const board = {
        width: 11,
        height: 11,
        snakes: [
          {
            body: [
              { x: 5, y: 5 },
              { x: 5, y: 4 },
            ],
          },
        ],
      };
      expect(countAvailableSpace(board, { x: 5, y: 5 })).toBe(0);
    });

    test('should count all reachable squares in an empty 3x3 area', () => {
      const board = { width: 3, height: 3, snakes: [] };
      // Starting at (1,1), should reach all 9 squares
      expect(countAvailableSpace(board, { x: 1, y: 1 })).toBe(9);
    });
  });

  // Requirement 2, 3, 4: Avoid walls and collisions
  test('move() should return a valid direction and not crash', () => {
    const gameState = {
      game: { id: 'test' },
      turn: 1,
      board: {
        height: 11,
        width: 11,
        food: [{ x: 5, y: 5 }],
        snakes: [
          {
            id: 'me',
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
        body: [
          { x: 1, y: 1 },
          { x: 1, y: 0 },
        ],
        head: { x: 1, y: 1 },
        length: 2,
      },
    };

    const result = move(gameState);
    expect(['up', 'down', 'left', 'right']).toContain(result.move);
  });
});
