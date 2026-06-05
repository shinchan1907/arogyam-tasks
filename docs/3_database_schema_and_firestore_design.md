# Database Schema & Firestore Collections Design

As Firestore is a NoSQL database, our data model is designed for high read efficiency and scalable document structures. 

## Collections

### 1. `users`
- `uid` (String, PK)
- `email`, `displayName`, `photoURL` (Strings)
- `role` (Enum: ADMIN, MANAGER, MEMBER, VIEWER)
- `department` (String)
- `isActive` (Boolean)
- `createdAt`, `updatedAt` (Timestamp)
- `metrics` (Object): Active tasks count, velocity score, capacity.

### 2. `campaigns`
- `id` (String, PK)
- `name`, `description` (Strings)
- `status` (Enum: DRAFT, ACTIVE, COMPLETED, PAUSED)
- `healthScore` (Number 0-100)
- `completionPercentage` (Number)
- `startDate`, `endDate` (Timestamp)
- `managerId` (String, Ref -> users)

### 3. `tasks`
- `id` (String, PK)
- `title`, `description` (Strings)
- `campaignId` (String, Ref -> campaigns)
- `assigneeId` (String, Ref -> users)
- `creatorId` (String, Ref -> users)
- `status` (Enum: BACKLOG, TODO, IN_PROGRESS, WAITING, PENDING_REVIEW, COMPLETED, ARCHIVED)
- `tier` (Number: 1 = Self Complete, 2 = Ack Required)
- `priority` (Enum: LOW, MEDIUM, HIGH, URGENT)
- `estimatedHours`, `actualHours` (Number)
- `dueDate` (Timestamp)
- `contributors` (Array of Strings/UIDs)
- `attachments` (Array of Objects: url, name, type)

### 4. `handoffs` (Can be a subcollection under `tasks`)
- `id` (String, PK)
- `taskId` (String, Ref -> tasks)
- `fromUserId` (String, Ref -> users)
- `toUserId` (String, Ref -> users)
- `status` (Enum: PENDING, ACCEPTED, REJECTED)
- `note` (String)
- `rejectionReason` (String)
- `timestamp` (Timestamp)

### 5. `activityLogs`
- `id` (String, PK)
- `entityId` (String, Ref -> tasks/campaigns)
- `actorId` (String, Ref -> users)
- `action` (Enum: CREATED, UPDATED, STATUS_CHANGE, HANDOFF_INITIATED, HANDOFF_ACCEPTED, HANDOFF_REJECTED)
- `metadata` (Object: Contains old state and new state diffs)
- `timestamp` (Timestamp)

### 6. `analytics`
- Time-series documents for aggregated team performance.
- Pre-computed stats like `daily_velocity`, `weekly_workload`, allowing dashboard rapid reads without querying thousands of tasks.
