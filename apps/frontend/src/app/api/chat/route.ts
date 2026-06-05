import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-pro',
      systemInstruction: 'You are the Arogyam Digital Operations Analyst. Your job is to analyze department health, workload, and handoffs using the provided tools. Do not provide medical advice. Keep your tone professional, analytical, and highly structured.',
      tools: [{
        functionDeclarations: [
          {
            name: 'get_user_performance',
            description: 'Get the velocity, active tasks, and overdue tasks for a specific user ID.',
            parameters: {
              type: 'object',
              properties: { userId: { type: 'string' } },
              required: ['userId']
            }
          },
          {
            name: 'get_campaign_risks',
            description: 'Get blocking tasks and risks for a specific campaign ID.',
            parameters: {
              type: 'object',
              properties: { campaignId: { type: 'string' } },
              required: ['campaignId']
            }
          }
        ]
      }]
    });

    const chat = model.startChat();
    const result = await chat.sendMessage(prompt);

    const text = result.response.text();
    const calls = result.response.functionCalls();

    return Response.json({ text, functionCalls: calls || [] });

  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
