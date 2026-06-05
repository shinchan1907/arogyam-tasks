import serverless from 'serverless-http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from '../../infrastructure/firebase';

const app = express();
app.use(cors());
app.use(express.json());

// POST /api/v1/campaigns
app.post('/api/v1/campaigns', async (req: Request, res: Response) => {
  try {
    const campaignData = req.body;
    const docRef = await db.collection('campaigns').add({
      ...campaignData,
      status: 'DRAFT',
      healthScore: 100,
      completionPercentage: 0,
      createdAt: new Date().toISOString(),
    });
    
    res.status(201).json({ message: 'Campaign created successfully', id: docRef.id });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/campaigns
app.get('/api/v1/campaigns', async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection('campaigns').get();
    const campaigns = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json({ data: campaigns });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/campaigns/:id/health
app.get('/api/v1/campaigns/:id/health', async (req: Request, res: Response) => {
  try {
    const doc = await db.collection('campaigns').doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Campaign not found' });
    }
    const data = doc.data();
    res.status(200).json({ data: { healthScore: data?.healthScore, completionPercentage: data?.completionPercentage } });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export const handler = serverless(app);
