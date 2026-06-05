# AI Insights & MCP Layer Design

The AI in ADOS acts as a "Digital Operations Analyst." It does not have raw database access. Instead, we implement an internal Model Context Protocol (MCP) layer.

## 1. Architecture Flow

`Client UI` -> `Next.js API Route` -> `Gemini API Call (with MCP Tools)` -> `Backend MCP Server (Lambda)` -> `Firestore`

When a user opens the "AI Analyst" tab, Gemini is invoked with a strict system prompt and given access to specific functions.

## 2. The Internal MCP Server

We expose a dedicated Lambda (`mcp-intelligence-service`) that adheres to the tool schema Gemini expects.

### Exposed Tools:
- `get_user_performance(userId: string)`: Returns velocity, active tasks, and overdue count.
- `get_workload_distribution(departmentId: string)`: Returns an array of users and their current capacity %.
- `get_handoff_analysis(timeframe: string)`: Returns systemic handoff bottlenecks between departments.
- `get_campaign_risks(campaignId: string)`: Returns overdue tasks and blocking dependencies for a campaign.

## 3. AI Use Cases & Prompts

### A. The Weekly Team Summary
**Trigger**: Manager clicks "Generate Weekly Report".
**Process**: 
1. Gemini calls `get_department_health()` and `get_handoff_analysis()`.
2. Gemini synthesizes a human-readable summary: "Design velocity is up 12%, but 4 tasks are stuck in handoff from Copywriting due to rejection reasons..."

### B. Workload Rebalancing
**Trigger**: Admin views a campaign that is falling behind.
**Process**:
1. Gemini calls `get_campaign_risks()` and `get_workload_distribution()`.
2. Gemini suggests: "Ankit is at 110% capacity with 3 urgent tasks. Rohit is at 60% capacity and has overlapping skills. Suggest reassigning 'Meta Ads Setup' to Rohit."

### C. Handoff Failure Analysis
**Process**: The AI analyzes the `rejectionReason` text from failed handoffs to identify patterns (e.g., "Missing assets", "Unclear copy"). It outputs targeted training suggestions for the team.

## 4. Security & Guardrails
- **Sandboxed Execution**: Gemini only receives the exact JSON returned by the MCP tools.
- **RBAC Binding**: If a 'Manager' invokes the AI, the Next.js layer injects their token. The MCP Lambda verifies the token, ensuring the AI can only query tools for data that the Manager is authorized to see.
