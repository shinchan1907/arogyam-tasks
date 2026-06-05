import serverless from 'serverless-http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from '../../infrastructure/firebase';

const app = express();
app.use(cors());
app.use(express.json());

// GET /api/v1/users
app.get('/api/v1/users', async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection('users').get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json({ data: users });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/users/:id
app.get('/api/v1/users/:id', async (req: Request, res: Response) => {
  try {
    const doc = await db.collection('users').doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ data: { id: doc.id, ...doc.data() } });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export const handler = serverless(app);
