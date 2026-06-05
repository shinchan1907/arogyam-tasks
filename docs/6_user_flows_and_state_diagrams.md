# User Flows & State Diagrams

## 1. Task Lifecycle States
`BACKLOG` ➡️ `TODO` ➡️ `IN_PROGRESS` ➡️ `WAITING` ➡️ `PENDING_REVIEW` ➡️ `COMPLETED` ➡️ `ARCHIVED`

## 2. Flow: Task Creation to Completion
1. **Creation**: Any member creates a task. Fields are populated, and importantly, the **Completion Tier** is set.
2. **Execution**: The Assignee moves the task from `TODO` to `IN_PROGRESS` and logs their work.
3. **Completion Route**:
   - **Tier 1 (Self-Complete)**: 
     - Task is routine/internal.
     - Member marks done ➡️ State changes to `COMPLETED`. 
     - Logged instantly in analytics.
   - **Tier 2 (Acknowledgement Required)**: 
     - Task is high-stakes/client-facing.
     - Member marks done ➡️ State changes to `PENDING_REVIEW`.
     - Admin/Manager is notified via Firebase Cloud Messaging/Email.
     - Manager reviews & Acknowledges ➡️ State changes to `COMPLETED`.
     - *Fallback*: If 24 hours pass without manager action, system auto-closes ➡️ State changes to `COMPLETED`.

## 3. Flow: The Handoff Relay
1. **Initiation**: Member A finishes their portion of work. Instead of marking done, they click \"Handoff\".
2. **Details**: Member A selects Member B as the next assignee and provides a required handoff note.
3. **State Change**: Task remains in `IN_PROGRESS`, but ownership is in a pending transfer state.
4. **Notification**: Member B receives an alert and reviews the task history + note.
   - **Acceptance**: Member B accepts. They become the new Assignee. Member A is logged as a contributor.
   - **Rejection**: Member B rejects and MUST provide a rejection reason. The task reverts back to Member A.
5. **Audit**: All actions (handoff notes, acceptances, rejections) are immutably written to `activityLogs`.
