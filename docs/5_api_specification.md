# API Specification

The ADOS backend provides REST APIs through AWS API Gateway connected to Node.js Lambda functions.

## 1. Tasks API (`/api/v1/tasks`)
- `POST /` - Create a new task.
- `GET /` - List tasks (Supports query params: assignee, campaign, status, dueDate).
- `GET /:id` - Get task details including handoff history.
- `PATCH /:id` - Update task attributes (status, hours logged, description).
- `POST /:id/handoff` - Initiate a handoff. Payload: `{ toUserId, note }`.
- `POST /:id/handoff/accept` - Accept a pending handoff.
- `POST /:id/handoff/reject` - Reject a pending handoff. Payload: `{ reason }`.
- `POST /:id/acknowledge` - Manager acknowledgement for Tier 2 tasks.

## 2. Campaigns API (`/api/v1/campaigns`)
- `POST /` - Create a campaign.
- `GET /` - List campaigns.
- `GET /:id/health` - Retrieve aggregated health and completion metrics.

## 3. Analytics API (`/api/v1/analytics`)
- `GET /team-velocity` - Returns velocity metrics across a timeframe.
- `GET /workload` - Returns workload score and capacity per user.
- `GET /bottlenecks` - Identifies tasks stuck in handoff or stagnant in progress.

## 4. MCP Tools Layer (For Gemini API)
The AI Insights Engine uses an internal set of structured MCP endpoints. Gemini does not get raw DB access.
- `get_user_performance(userId, timeframe)`
- `get_campaign_health(campaignId)`
- `get_team_summary(department)`
- `get_department_health(department)`
- `get_workload_distribution()`
- `get_handoff_analysis()`
- `get_overdue_tasks()`
- `get_campaign_risks()`
- `get_velocity_metrics()`
- `get_task_bottlenecks()`
