# Analytics Engine Design

The goal of the ADOS analytics engine is to avoid complex, expensive queries on NoSQL reads while still providing rich, real-time insights for the dashboards.

## 1. The Pre-computation Strategy

Firestore is not suited for complex `GROUP BY` or `SUM()` aggregations at runtime. Instead, we use an **Event-Driven Pre-computation Pattern**.

### Architecture:
1. **Activity Log Stream**: Every time a task's status changes (e.g., Completed, Handoff Accepted), the `workflow-service` writes an immutable record to the `activityLogs` collection.
2. **Triggered Lambda**: A background Lambda triggers on `activityLogs` inserts.
3. **Metric Updates**: The Lambda increments/decrements counters inside the `users/{userId}/metrics` and `departments/{deptId}/metrics` documents.

## 2. Core Metrics Calculated

### A. Team Velocity Score
- **Definition**: Average number of estimated hours completed vs. actual hours logged per week.
- **Calculation**: Running average updated upon task completion.

### B. Workload Capacity Limit
- **Definition**: How utilized a team member is based on their active `IN_PROGRESS` and `TODO` tasks relative to their weekly hour capacity (e.g., 40 hours).
- **Calculation**: Sum of `estimatedHours` for open tasks. If `> 85%`, flag as "Overloaded".

### C. Handoff Success Rate
- **Definition**: The ratio of accepted handoffs vs rejected handoffs.
- **Purpose**: Identifies systemic bottlenecks (e.g., the design team rejecting 40% of copy tasks due to missing context).

### D. Campaign Health Score
- **Definition**: A dynamically calculated score (0-100).
- **Factors**: 
  - % of Tasks Overdue (- weight)
  - % of Subtasks Completed (+ weight)
  - Recent Handoff Rejections (- weight)

## 3. Scheduled Aggregations (AWS EventBridge)
A nightly CRON job runs at 12:00 AM IST to compile daily snapshots. This creates a time-series record in the `analytics` collection, which the frontend uses to draw historical line charts (e.g., "Velocity over the last 30 days").
