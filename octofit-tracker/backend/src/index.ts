import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import db from './config/database.js';
import { Activity, LeaderboardEntry, Team, User, Workout } from './models/index.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8000);
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());

app.get('/api/health', async (_req: Request, res: Response) => {
  const isConnected = db.readyState === 1;

  res.json({
    status: 'ok',
    service: 'octofit-backend',
    apiBaseUrl,
    database: isConnected ? 'connected' : 'disconnected',
  });
});

app.get('/api/users/', async (_req: Request, res: Response) => {
  const users = await User.find().lean();
  res.json({ data: users, apiBaseUrl });
});

app.post('/api/users/', async (req: Request, res: Response) => {
  const createdUser = await User.create(req.body);
  res.status(201).json({ data: createdUser, apiBaseUrl });
});

app.get('/api/teams/', async (_req: Request, res: Response) => {
  const teams = await Team.find().populate('members').lean();
  res.json({ data: teams, apiBaseUrl });
});

app.post('/api/teams/', async (req: Request, res: Response) => {
  const createdTeam = await Team.create(req.body);
  res.status(201).json({ data: createdTeam, apiBaseUrl });
});

app.get('/api/activities/', async (_req: Request, res: Response) => {
  const activities = await Activity.find().populate('userId').lean();
  res.json({ data: activities, apiBaseUrl });
});

app.post('/api/activities/', async (req: Request, res: Response) => {
  const createdActivity = await Activity.create(req.body);
  res.status(201).json({ data: createdActivity, apiBaseUrl });
});

app.get('/api/leaderboard/', async (_req: Request, res: Response) => {
  const leaderboard = await LeaderboardEntry.find().populate('userId').lean();
  res.json({ data: leaderboard, apiBaseUrl });
});

app.post('/api/leaderboard/', async (req: Request, res: Response) => {
  const createdEntry = await LeaderboardEntry.create(req.body);
  res.status(201).json({ data: createdEntry, apiBaseUrl });
});

app.get('/api/workouts/', async (_req: Request, res: Response) => {
  const workouts = await Workout.find().lean();
  res.json({ data: workouts, apiBaseUrl });
});

app.post('/api/workouts/', async (req: Request, res: Response) => {
  const createdWorkout = await Workout.create(req.body);
  res.status(201).json({ data: createdWorkout, apiBaseUrl });
});

app.listen(port, () => {
  console.log(`Octofit backend listening on port ${port}`);
  console.log(`API base URL: ${apiBaseUrl}`);
});
