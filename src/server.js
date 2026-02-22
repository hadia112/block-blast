const express = require('express');
const cors = require('cors');
const gameRouter = require('./routes/game');
const leaderboardRouter = require('./routes/leaderboard');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Block Blast API is running' });
});

app.use('/api/games', gameRouter);
app.use('/api/leaderboard', leaderboardRouter);

app.listen(PORT, () => {
  console.log(`Block Blast API running at http://localhost:${PORT}`);
});
