import serverless from 'serverless-http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from '../../infrastructure/firebase';

const app = express();
app.use(cors());
app.use(express.json());

// POST /api/v1/tasks
app.post('/api/v1/tasks', async (req: Request, res: Response) => {
  try {
    const taskData = req.body;
    // In a real app, we validate with Zod here
    const docRef = await db.collection('tasks').add({
      ...taskData,
      createdAt: new Date().toISOString(),
    });
    
    res.status(201).json({ message: 'Task created successfully', id: docRef.id });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/tasks
app.get('/api/v1/tasks', async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection('tasks').get();
    const tasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json({ data: tasks });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/v1/tasks/:id
app.get('/api/v1/tasks/:id', async (req: Request, res: Response) => {
  try {
    const doc = await db.collection('tasks').doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ data: { id: doc.id, ...doc.data() } });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/v1/tasks/:id/handoff
app.post('/api/v1/tasks/:id/handoff', async (req: Request, res: Response) => {
  try {
    const { toUserId, note } = req.body;
    const taskId = req.params.id;
    
    // Log handoff initiation in activityLogs
    await db.collection('activityLogs').add({
      entityId: taskId,
      action: 'HANDOFF_INITIATED',
      metadata: { toUserId, note },
      timestamp: new Date().toISOString()
    });

    res.status(200).json({ message: `Handoff initiated for task ${taskId} to user ${toUserId}` });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export const handler = serverless(app);
