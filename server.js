/**
 * @fileoverview Express server configuration and route handlers
 * @module server
 * @description
 * This module creates and configures an Express.js server that implements
 * the Battlesnake API endpoints for game communication.
 */

import express from 'express';

/**
 * Creates and configures an Express.js application with Battlesnake API routes
 *
 * @function createApp
 * @param {Object} handlers - Game logic handlers
 * @param {Function} handlers.info - Returns snake appearance configuration
 * @param {Function} handlers.start - Called when game starts
 * @param {Function} handlers.move - Called to determine next move
 * @param {Function} handlers.end - Called when game ends
 *
 * @returns {Object} Configured Express application
 *
 * @description
 * Sets up the following API endpoints:
 * - GET / - Returns snake information
 * - POST /start - Initializes the game
 * - POST /move - Determines the next move
 * - POST /end - Finalizes the game\n *
 * @example
 * const handlers = {
 *   info: () => ({apiversion: '1', color: '#ff0000'}),
 *   start: (state) => {},
 *   move: (state) => ({move: 'up'}),
 *   end: (state) => {}
 * };
 * const app = createApp(handlers);
 */
export const createApp = (handlers) => {
  const app = express();
  app.use(express.json());

  app.get('/', (req, res) => res.send(handlers.info()));

  app.post('/start', (req, res) => {
    handlers.start(req.body);
    res.json({});
  });

  app.post('/move', (req, res) => {
    const moveResponse = handlers.move(req.body);
    res.send(moveResponse);
  });

  app.post('/end', (req, res) => {
    handlers.end(req.body);
    res.send('ok');
  });

  return app;
};

/**
 * Starts the HTTP server with configured handlers
 *
 * @function runServer
 * @param {Object} handlers - Game logic handlers
 * @param {Function} handlers.info - Returns snake appearance configuration
 * @param {Function} handlers.start - Called when game starts
 * @param {Function} handlers.move - Called to determine next move
 * @param {Function} handlers.end - Called when game ends
 *
 * @returns {void}
 *
 * @description
 * Creates an Express application using createApp and listens on the specified port.
 * Port is determined by the PORT environment variable or defaults to 8080.\n *
 * @example
 * const handlers = {
 *   info: () => ({apiversion: '1', color: '#ff0000'}),
 *   start: (state) => console.log('Game started'),
 *   move: (state) => ({move: 'up'}),
 *   end: (state) => console.log('Game ended')
 * };
 * runServer(handlers);\n *
 * // Server starts at http://0.0.0.0:8080 (or custom PORT)
 */
export default function runServer(handlers) {
  const app = createApp(handlers);
  const port = process.env.PORT || 8080;
  app.listen(port, () => {
    console.log(`Starting Battlesnake at http://0.0.0.0:${port}...`);
  });
}
