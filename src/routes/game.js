const express = require('express');
const router = express.Router();
const gameService = require('../services/gameService');

// Create a new game
router.post('/', (req, res) => {
  try {
    const { playerName, gridRows = 10, gridCols = 10 } = req.body;
    const game = gameService.createGame(playerName || 'Player', gridRows, gridCols);
    res.status(201).json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get game by ID
router.get('/:id', (req, res) => {
  const game = gameService.getGame(req.params.id);
  if (!game) return res.status(404).json({ error: 'Game not found' });
  res.json(game);
});

// Place a block on the grid
router.post('/:id/place', (req, res) => {
  try {
    const { row, col, shape } = req.body;
    const game = gameService.placeBlock(req.params.id, row, col, shape);
    res.json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Clear completed lines and update score
router.post('/:id/clear-lines', (req, res) => {
  try {
    const game = gameService.clearLines(req.params.id);
    res.json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// End game and submit score to leaderboard
router.post('/:id/end', (req, res) => {
  try {
    const game = gameService.endGame(req.params.id);
    res.json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
