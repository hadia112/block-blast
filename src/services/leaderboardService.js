const scores = [];

function addScore(playerName, score, linesCleared = 0) {
  scores.push({
    playerName,
    score,
    linesCleared,
    date: new Date().toISOString(),
  });
  scores.sort((a, b) => b.score - a.score);
}

function getTopScores(limit = 10) {
  return scores.slice(0, limit);
}

function getScoresAroundPlayer(playerName, range = 5) {
  const index = scores.findIndex((s) => s.playerName === playerName);
  if (index < 0) return getTopScores(10);
  const start = Math.max(0, index - range);
  const end = Math.min(scores.length, index + range + 1);
  return scores.slice(start, end).map((s, i) => ({ rank: start + i + 1, ...s }));
}

module.exports = {
  addScore,
  getTopScores,
  getScoresAroundPlayer,
};
