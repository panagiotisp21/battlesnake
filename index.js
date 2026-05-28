import runServer from './server.js';

/**
 * Returns Battlesnake appearance
 * Requirement 1: Customize snake appearance
 */
export function info() {
  return {
    apiversion: '1',
    author:
      'Alexios Kalmpouros, Panagiotis Peppas, Albert Jefferson Abuy, Ydnar Nick Rico',
    color: '#1a1c23', // Matte Obsidian Black body
    head: 'shacman', // Sleek cyber/robotic helmet
    tail: 'block-bump', // Angular, mechanical tail segments
  };
}

/**
 * Logic called at the start of each game
 */
export function start(_gameState) {
  console.log('GAME START');
}

/**
 * Logic called at the end of each game
 */
export function end(_gameState) {
  console.log('GAME OVER');
}

/**
 * Helper: find closest food using Manhattan distance
 * Requirement 8: Find and eat closest food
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
 * Helper: Flood Fill algorithm to count available space
 * Requirement 19: Implement flood fill algorithm using TDD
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
 * MAIN MOVE LOGIC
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

// Snake eater

  // 5. Find a victim (smaller snake)
  let closestVictim = null;
  let minVictimDist = Infinity;

  if (board.snakes) {
    for (const snake of board.snakes) {
      if (snake.id === gameState.you.id || !snake.body || snake.body.length === 0) continue;

      const enemyLength = snake.length || snake.body.length;

      // Target them only if we are strictly larger
      if (myLength > enemyLength) {
        const enemyHead = snake.body[0];
        const dist = Math.abs(myHead.x - enemyHead.x) + Math.abs(myHead.y - enemyHead.y);

        if (dist < minVictimDist) {
          minVictimDist = dist;
          closestVictim = enemyHead;
        }
      }
    }
  }

  const food = board.food || [];
  const closestFood = getClosestFood(myHead, food);

  let finalMove = bestMove.direction;

  // 6. Priority selection: survival, hunting, or food
  let target = null;
  const health = gameState.you.health || 100;


  // 7. Move towards the target while ensuring safe space
  if (target && bestMove.space > myLength) {
    const approachingMoves = moveChoices.filter((choice) => {
      if (choice.direction === 'right' && target.x > myHead.x) return true;
      if (choice.direction === 'left' && target.x < myHead.x) return true;
      if (choice.direction === 'up' && target.y > myHead.y) return true;
      if (choice.direction === 'down' && target.y < myHead.y) return true;
      return false;
    });

    if (approachingMoves.length > 0) {
      finalMove = approachingMoves[0].direction;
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