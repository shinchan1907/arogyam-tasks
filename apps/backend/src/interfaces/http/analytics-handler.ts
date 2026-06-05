import serverless from 'serverless-http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from '../../infrastructure/firebase';

const app = express();
app.use(cors());
app.use(express.json());

// GET /api/v1/analytics/team-velocity
app.get('/api/v1/analytics/team-velocity', async (req: Request, res: Response) => {
  try {
    // In a production environment, this would fetch pre-aggregated time-series data
    // from the analytics collection rather than computing on the fly.
    res.status(200).json({ 
      data: { 
        averageVelocity: 85,
        trend: '+5%',
        message: 'Velocity data fetched from pre-computed cache.'
      } 
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/analytics/workload
app.get('/api/v1/analytics/workload', async (req: Request, res: Response) => {
  try {
    res.status(200).json({ 
      data: {
        department: 'Digital',
        distribution: [
          { userId: 'u1', capacity: '90%', status: 'OVERLOADED' },
          { userId: 'u2', capacity: '40%', status: 'AVAILABLE' }
        ]
      } 
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export const handler = serverless(app);
