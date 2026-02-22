const express = require('express');
const router = express.Router();
const leaderboardService = require('../services/leaderboardService');

// Get top scores
router.get('/', (req, res) => {
  const limit = Math.min(parseInt(req.query.limit) || 10, 100);
  const scores = leaderboardService.getTopScores(limit);
  res.json({ leaderboard: scores });
});

// Get leaderboard around a player
router.get('/player/:playerName', (req, res) => {
  const scores = leaderboardService.getScoresAroundPlayer(req.params.playerName);
  res.json({ leaderboard: scores });
});

module.exports = router;
