import serverless from 'serverless-http';
import express, { Request, Response } from 'express';
import cors from 'cors';
import { db } from '../../infrastructure/firebase';

const app = express();
app.use(cors());
app.use(express.json());

// This handler acts as the Model Context Protocol (MCP) tool server for Gemini
// It strictly expects valid JSON tool calls and returns JSON tool responses.

// POST /api/v1/mcp/tools
app.post('/api/v1/mcp/tools', async (req: Request, res: Response) => {
  try {
    const { toolName, parameters } = req.body;

    switch (toolName) {
      case 'get_user_performance':
        const { userId } = parameters;
        // Mock DB fetch for AI
        res.status(200).json({
          userId,
          velocityScore: 92,
          overdueTasks: 1,
          activeTasks: 4
        });
        break;

      case 'get_campaign_risks':
        const { campaignId } = parameters;
        res.status(200).json({
          campaignId,
          riskLevel: 'HIGH',
          blockingTasks: ['Design Assets Pending'],
          overdueCount: 2
        });
        break;

      default:
        res.status(400).json({ error: `Tool ${toolName} not found or unsupported` });
    }

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export const handler = serverless(app);
