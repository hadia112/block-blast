# Block Blast – Backend API

REST API for the Block Blast puzzle game. Handles game state, placing blocks, clearing lines, scoring, and leaderboard.

## Setup

```bash
npm install
npm start
```

Dev with auto-reload: `npm run dev`

API base URL: `http://localhost:3000`

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/api/games` | Create game `{ "playerName": "…", "gridRows": 10, "gridCols": 10 }` |
| GET | `/api/games/:id` | Get game state |
| POST | `/api/games/:id/place` | Place block `{ "row", "col", "shape": "I\|O\|T\|S\|Z\|L\|J" }` |
| POST | `/api/games/:id/clear-lines` | Clear full rows and update score |
| POST | `/api/games/:id/end` | End game and submit to leaderboard |
| GET | `/api/leaderboard` | Top scores `?limit=10` |
| GET | `/api/leaderboard/player/:name` | Scores around a player |

## Block shapes

`I`, `O`, `T`, `S`, `Z`, `L`, `J` (standard tetris-like shapes).
