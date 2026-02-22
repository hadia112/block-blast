function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Predefined block shapes (row, col offsets). Each shape is an array of [r,c].
const SHAPES = {
  I: [[0, 0], [0, 1], [0, 2], [0, 3]],
  O: [[0, 0], [0, 1], [1, 0], [1, 1]],
  T: [[0, 0], [0, 1], [0, 2], [1, 1]],
  S: [[0, 1], [0, 2], [1, 0], [1, 1]],
  Z: [[0, 0], [0, 1], [1, 1], [1, 2]],
  L: [[0, 0], [1, 0], [2, 0], [2, 1]],
  J: [[0, 1], [1, 1], [2, 0], [2, 1]],
};

const games = new Map();

function createEmptyGrid(rows, cols) {
  return Array(rows).fill(null).map(() => Array(cols).fill(0));
}

function createGame(playerName, gridRows = 10, gridCols = 10) {
  const id = generateId();
  const game = {
    id,
    playerName,
    grid: createEmptyGrid(gridRows, gridCols),
    gridRows,
    gridCols,
    score: 0,
    level: 1,
    linesCleared: 0,
    status: 'playing',
    createdAt: new Date().toISOString(),
  };
  games.set(id, game);
  return game;
}

function getGame(id) {
  return games.get(id) || null;
}

function getShapeCells(shapeKey) {
  const key = (shapeKey || 'O').toUpperCase();
  return SHAPES[key] || SHAPES.O;
}

function canPlace(grid, gridRows, gridCols, row, col, shape) {
  const cells = Array.isArray(shape) ? shape : getShapeCells(shape);
  for (const [dr, dc] of cells) {
    const r = row + dr;
    const c = col + dc;
    if (r < 0 || r >= gridRows || c < 0 || c >= gridCols) return false;
    if (grid[r][c] !== 0) return false;
  }
  return true;
}

function placeBlock(id, row, col, shape) {
  const game = games.get(id);
  if (!game) throw new Error('Game not found');
  if (game.status !== 'playing') throw new Error('Game already ended');

  const cells = Array.isArray(shape) ? shape : getShapeCells(shape);
  if (!canPlace(game.grid, game.gridRows, game.gridCols, row, col, shape)) {
    throw new Error('Cannot place block at this position');
  }

  const blockId = 1 + Math.max(0, ...game.grid.flat());
  for (const [dr, dc] of cells) {
    game.grid[row + dr][col + dc] = blockId;
  }
  game.score += cells.length * 10;
  return game;
}

function clearLines(id) {
  const game = games.get(id);
  if (!game) throw new Error('Game not found');
  if (game.status !== 'playing') throw new Error('Game already ended');

  const fullRows = [];
  for (let r = 0; r < game.gridRows; r++) {
    if (game.grid[r].every((cell) => cell !== 0)) fullRows.push(r);
  }

  for (const r of fullRows.sort((a, b) => b - a)) {
    game.grid.splice(r, 1);
    game.grid.unshift(Array(game.gridCols).fill(0));
  }

  const cleared = fullRows.length;
  game.linesCleared += cleared;
  game.score += cleared * 100 * game.level;
  if (cleared > 0) game.level = Math.floor(game.linesCleared / 10) + 1;
  return game;
}

function endGame(id) {
  const game = games.get(id);
  if (!game) throw new Error('Game not found');
  game.status = 'ended';
  const leaderboardService = require('./leaderboardService');
  leaderboardService.addScore(game.playerName, game.score, game.linesCleared);
  return game;
}

module.exports = {
  createGame,
  getGame,
  placeBlock,
  clearLines,
  endGame,
  SHAPES,
  getShapeCells,
};
