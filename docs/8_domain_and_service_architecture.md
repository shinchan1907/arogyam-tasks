# Domain & Service Layer Architecture

This document outlines the Domain-Driven Design (DDD) principles applied to the backend, implemented via AWS Lambdas.

## 1. Domain Architecture (Clean Architecture)

We structure the backend to separate business rules from infrastructure:

```text
apps/backend/src/
├── domain/            # Core business entities & rules (Task, Campaign, User)
├── use-cases/         # Application logic (e.g., "InitiateHandoff", "AcknowledgeTask")
├── interfaces/        # API Controllers, Gateway Handlers
└── infrastructure/    # Firestore repositories, Firebase Admin bindings, external APIs
```

### Core Domains:
1. **Identity Domain**: Manages User Profiles, Roles, and Department structures.
2. **Operations Domain**: Manages Campaigns, Tasks, and Subtasks.
3. **Collaboration Domain**: Manages Handoffs, Notes, and Activity Logs.
4. **Insights Domain**: Manages Performance metrics and Team Velocity.

## 2. Service Layer Design

Since we are utilizing a Serverless architecture, services are mapped to specific Lambda functions via the API Gateway. To optimize cold starts and reduce complexity, we group related use-cases into "Service Lambdas".

### Deployed Services:
- **`operations-service`**: Handles all CRUD for Tasks and Campaigns.
  - Endpoints: `/tasks/*`, `/campaigns/*`
- **`workflow-service`**: Highly specialized service for Handoffs and Tier 2 Acknowledgements. Separating this ensures that our most complex logic scales independently.
  - Endpoints: `/tasks/:id/handoff`, `/tasks/:id/acknowledge`
- **`analytics-aggregator-service`**: Triggered via cron (AWS EventBridge) and API. Computes daily/weekly team velocity and capacity limits.
- **`notifications-service`**: Listens to Firestore streams or direct invocation. Handles pushing notifications via Firebase Cloud Messaging and emails.
- **`mcp-intelligence-service`**: Exposes the specialized MCP tools for the Gemini AI Engine.

## 3. SOLID Principles Check
- **Single Responsibility**: Each Lambda focuses on a specific domain boundary.
- **Open/Closed**: Features like new task completion tiers can be added via new Use-Case classes without modifying existing ones.
- **Dependency Inversion**: Handlers rely on abstract Repository interfaces, meaning we can swap Firestore for DynamoDB in the future with zero changes to business logic.
