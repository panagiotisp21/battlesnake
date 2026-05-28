/**
 * @fileoverview Battlesnake game logic and move determination
 * @module index
 * @description
 * This module contains the core game state handling and movement decision logic
 * for the Battlesnake game. It implements collision avoidance, food-seeking behavior,
 * and space optimization using a flood-fill algorithm.
 */

import runServer from './server.js';

/**
 * Returns Battlesnake appearance configuration
 *
 * @function info
 * @returns {Object} The snake's appearance configuration
 * @returns {string} returns.apiversion - API version (1)
 * @returns {string} returns.author - Authors of the snake
 * @returns {string} returns.color - Hex color code for the snake (#0030df)
 * @returns {string} returns.head - Head style identifier (shacman)
 * @returns {string} returns.tail - Tail style identifier (block-bump)
 *
 * @description
 * Customizes the visual appearance of the snake on the game board.
 * This includes the snake's color, head style, and tail style.
 * Requirement 1: Customize snake appearance
 *
 * @example
 * const appearance = info();
 * console.log(appearance.color); // '#0030df'
 * console.log(appearance.head);  // 'shacman'
 */
export function info() {
  return {
    apiversion: '1',
    author:
      'Alexios Kalmpouros, Panagiotis Peppas, Albert Jefferson Abuy, Ydnar Nick Rico',
    color: '#0030df', // Matte Obsidian Black body
    head: 'shacman', // Sleek cyber/robotic helmet
    tail: 'block-bump', // Angular, mechanical tail segments
  };
}

/**
 * Initializes the game state at the start of each game
 *
 * @function start
 * @param {Object} _gameState - The initial game state
 * @param {Object} _gameState.game - Information about the game
 * @param {number} _gameState.turn - The current turn number
 * @param {Object} _gameState.board - The game board state
 * @param {Object} _gameState.you - The current snake
 *
 * @returns {void}
 *
 * @description
 * Called at the start of each game. This function can be used for initializations,
 * logging, or strategy planning. Currently logs 'GAME START' to the console.
 */
export function start(_gameState) {
  console.log('GAME START');
}

/**
 * Handles game end logic and cleanup
 *
 * @function end
 * @param {Object} _gameState - The final game state
 * @param {Object} _gameState.game - Information about the game
 * @param {number} _gameState.turn - The final turn number
 * @param {Object} _gameState.board - The final board state
 * @param {Object} _gameState.you - The final snake state
 *
 * @returns {void}
 *
 * @description
 * Called at the end of each game. This function can be used for logging,
 * statistics collection, or post-game analysis. Currently logs 'GAME OVER' to the console.
 */
export function end(_gameState) {
  console.log('GAME OVER');
}

/**
 * Finds the closest food item to the snake's head using Manhattan distance
 *
 * @function getClosestFood
 * @param {Object} head - The snake's head coordinates
 * @param {number} head.x - X coordinate of the head
 * @param {number} head.y - Y coordinate of the head
 * @param {Array<Object>} food - Array of food items on the board
 * @param {number} food[].x - X coordinate of food item
 * @param {number} food[].y - Y coordinate of food item
 *
 * @returns {Object|null} The closest food item, or null if no food available
 * @returns {number} returns.x - X coordinate of the closest food
 * @returns {number} returns.y - Y coordinate of the closest food
 *
 * @description
 * Uses Manhattan distance (|x1-x2| + |y1-y2|) to calculate distances between
 * the snake's head and each food item. Returns the food item with minimum distance.
 * Requirement 8: Find and eat closest food
 *
 * @example
 * const head = {x: 5, y: 5};
 * const food = [{x: 7, y: 5}, {x: 2, y: 2}];
 * const closest = getClosestFood(head, food);
 * // Returns {x: 7, y: 5} with Manhattan distance 2
 */
export const getClosestFood = (head, food) => {
  if (!food || food.length === 0) return null;
  let closest = null;
  let minDistance = Infinity;

  for (const f of food) {
    const distance = Math.abs(head.x - f.x) + Math.abs(head.y - f.y);

    if (distance < minDistance) {
      minDistance = distance;
      closest = f;
    }
  }

  return closest;
};

/**
 * Counts available safe spaces from a given point using flood fill algorithm
 *
 * @function countAvailableSpace
 * @param {Object} board - The game board
 * @param {number} board.width - Width of the board
 * @param {number} board.height - Height of the board
 * @param {Array<Object>} board.snakes - Array of all snakes on the board
 * @param {Object} startPoint - The starting point for flood fill
 * @param {number} startPoint.x - X coordinate of the starting point
 * @param {number} startPoint.y - Y coordinate of the starting point
 *
 * @returns {number} The number of available spaces reachable from the start point
 *
 * @description
 * Uses breadth-first search (BFS) to count all reachable empty spaces from a starting point.
 * Avoids spaces occupied by snake bodies. Returns 0 if start point is invalid or occupied.
 * This is crucial for the AI to avoid trapping itself in small spaces.
 * Requirement 19: Implement flood fill algorithm using TDD
 *
 * @example
 * const board = {width: 11, height: 11, snakes: []};
 * const space = countAvailableSpace(board, {x: 5, y: 5});
 * // Returns number of reachable empty spaces
 */
export const countAvailableSpace = (board, startPoint) => {
  if (
    !board ||
    startPoint.x < 0 ||
    startPoint.x >= board.width ||
    startPoint.y < 0 ||
    startPoint.y >= board.height
  ) {
    return 0;
  }

  const queue = [startPoint];
  const visited = new Set();
  visited.add(`${startPoint.x},${startPoint.y}`);
  let count = 0;

  while (queue.length > 0) {
    const curr = queue.shift();

    // Requirement 3 & 4: Avoid collisions with all snakes
    const isOccupied =
      board.snakes &&
      board.snakes.some(
        (s) => s.body && s.body.some((p) => p.x === curr.x && p.y === curr.y),
      );

    if (isOccupied) continue;

    count++;

    const neighbors = [
      { x: curr.x, y: curr.y + 1 },
      { x: curr.x, y: curr.y - 1 },
      { x: curr.x - 1, y: curr.y },
      { x: curr.x + 1, y: curr.y },
    ];

    for (const n of neighbors) {
      const key = `${n.x},${n.y}`;
      const inBounds =
        n.x >= 0 && n.x < board.width && n.y >= 0 && n.y < board.height;

      if (inBounds && !visited.has(key)) {
        visited.add(key);
        queue.push(n);
      }
    }
  }
  return count;
};

/**
 * Determines the next safe move for the snake
 *
 * @function move
 * @param {Object} gameState - The current game state
 * @param {Object} gameState.game - Information about the game
 * @param {number} gameState.turn - Current turn number
 * @param {Object} gameState.board - The current board state
 * @param {number} gameState.board.width - Board width
 * @param {number} gameState.board.height - Board height
 * @param {Array<Object>} gameState.board.food - Array of food coordinates
 * @param {Array<Object>} gameState.board.snakes - Array of all snakes
 * @param {Object} gameState.you - The current snake
 * @param {string} gameState.you.id - Snake ID
 * @param {number} gameState.you.length - Snake length
 * @param {number} gameState.you.health - Current health (0-100)
 * @param {Array<Object>} gameState.you.body - Array of body coordinates
 * @param {Object} gameState.you.head - Head coordinates
 *
 * @returns {Object} Move response
 * @returns {string} returns.move - Direction: 'up', 'down', 'left', or 'right'
 *
 * @description
 * Core game logic that determines the next move using a multi-stage decision process:
 * 1. Prevents backward movement (moving into neck)
 * 2. Avoids wall collisions
 * 3. Avoids snake collisions with enemy head prediction
 * 4. Ranks moves using flood fill algorithm to avoid trapping
 * 5. Optimally seeks food when space is sufficient
 *
 * Falls back to 'down' if no safe moves are available.
 *
 * @example
 * const gameState = { board: {...}, you: {...} };
 * const moveResponse = move(gameState);
 * // Returns {move: 'up'}
 */
export function move(gameState) {
  const isMoveSafe = {
    up: true,
    down: true,
    left: true,
    right: true,
  };

  // Safe adapters for head and neck initialization to support varied/old template test structures
  const myHead = gameState.you.body
    ? gameState.you.body[0]
    : gameState.you.head || { x: 0, y: 0 };
  const myNeck =
    gameState.you.body && gameState.you.body.length > 1
      ? gameState.you.body[1]
      : null;

  // 1. Prevent moving backwards (Only if neck exists)
  if (myNeck) {
    if (myNeck.x < myHead.x) isMoveSafe.left = false;
    else if (myNeck.x > myHead.x) isMoveSafe.right = false;
    else if (myNeck.y < myHead.y) isMoveSafe.down = false;
    else if (myNeck.y > myHead.y) isMoveSafe.up = false;
  }

  const board = gameState.board;
  if (!board) return { move: 'up' }; // Ultimate structural safe fallback

  // 2. Wall collision check (Requirement 2)
  if (myHead.x === 0) isMoveSafe.left = false;
  if (myHead.x === board.width - 1) isMoveSafe.right = false;
  if (myHead.y === 0) isMoveSafe.down = false;
  if (myHead.y === board.height - 1) isMoveSafe.up = false;

  // 3. Snake collision check and advanced tactics (Requirement 3, 4 & 17)
  const myLength =
    gameState.you.length ||
    (gameState.you.body ? gameState.you.body.length : 1);

  if (board.snakes) {
    for (const snake of board.snakes) {
      if (!snake.body || snake.body.length === 0) continue;
      const bodyLength = snake.body.length;

      // Predict enemy head-on movements (Requirement 4)
      if (snake.id !== gameState.you.id) {
        const enemyHead = snake.body[0];
        const potentialEnemyMoves = [
          { x: enemyHead.x, y: enemyHead.y + 1 },
          { x: enemyHead.x, y: enemyHead.y - 1 },
          { x: enemyHead.x - 1, y: enemyHead.y },
          { x: enemyHead.x + 1, y: enemyHead.y },
        ];

        for (const target of potentialEnemyMoves) {
          // Avoid squares the enemy can reach if they are equal to or longer than us
          if ((snake.length || bodyLength) >= myLength) {
            if (target.x === myHead.x && target.y === myHead.y + 1)
              isMoveSafe.up = false;
            if (target.x === myHead.x && target.y === myHead.y - 1)
              isMoveSafe.down = false;
            if (target.x === myHead.x - 1 && target.y === myHead.y)
              isMoveSafe.left = false;
            if (target.x === myHead.x + 1 && target.y === myHead.y)
              isMoveSafe.right = false;
          }
        }
      }

      // Standard body and tail tracking sweep (Requirement 17)
      for (let i = 0; i < bodyLength; i++) {
        const part = snake.body[i];
        const isTail = i === bodyLength - 1;
        const justAte = snake.health === 100;

        // Tail following: if it's a tail and they didn't just eat, it will move out of the way next turn
        if (isTail && !justAte) {
          continue;
        }

        if (part.x === myHead.x && part.y === myHead.y + 1)
          isMoveSafe.up = false;
        if (part.x === myHead.x && part.y === myHead.y - 1)
          isMoveSafe.down = false;
        if (part.x === myHead.x - 1 && part.y === myHead.y)
          isMoveSafe.left = false;
        if (part.x === myHead.x + 1 && part.y === myHead.y)
          isMoveSafe.right = false;
      }
    }
  }

  const safeMoves = Object.keys(isMoveSafe).filter((key) => isMoveSafe[key]);

  if (safeMoves.length === 0) {
    return { move: 'down' };
  }

  // 4. Use Flood Fill to rank safe moves (Requirement 19)
  const moveChoices = safeMoves.map((m) => {
    const nextHead = { ...myHead };
    if (m === 'up') nextHead.y++;
    if (m === 'down') nextHead.y--;
    if (m === 'left') nextHead.x--;
    if (m === 'right') nextHead.x++;

    return {
      direction: m,
      space: countAvailableSpace(board, nextHead),
    };
  });

  moveChoices.sort((a, b) => b.space - a.space);

  const bestMove = moveChoices[0];
  const food = board.food || [];
  const closestFood = getClosestFood(myHead, food);

  let finalMove = bestMove.direction;

  // 5. Food Logic (Requirement 8): Only chase if safe and space-optimized
  if (closestFood && bestMove.space > myLength) {
    const foodApproachingMoves = moveChoices.filter((choice) => {
      if (choice.direction === 'right' && closestFood.x > myHead.x) return true;
      if (choice.direction === 'left' && closestFood.x < myHead.x) return true;
      if (choice.direction === 'up' && closestFood.y > myHead.y) return true;
      if (choice.direction === 'down' && closestFood.y < myHead.y) return true;
      return false;
    });

    if (foodApproachingMoves.length > 0) {
      finalMove = foodApproachingMoves[0].direction;
    }
  }

  return { move: finalMove };
}

/* START SERVER */
if (process.env.NODE_ENV !== 'test') {
  runServer({
    info,
    start,
    move,
    end,
  });
}
