# Technical Architecture Document

## 1. Technology Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS, Shadcn UI, Zustand, TanStack Query, PWA. Deployed on **Vercel**.
- **Backend**: AWS Lambda, API Gateway, Node.js/TypeScript, Serverless Framework.
- **Database**: Firebase Firestore (NoSQL).
- **Realtime**: Firebase Realtime DB (Live Kanban board updates) & Firebase Cloud Messaging (Notifications).
- **Storage**: Firebase Storage (File attachments, exports).
- **Authentication**: Firebase Authentication (Google SSO).
- **AI Intelligence**: Gemini API orchestrated via an internal MCP (Model Context Protocol) tool layer.

## 2. Repository Strategy: Monorepo
We will utilize a monorepo approach (e.g., using Turborepo or similar) to share types and validation logic between the client and server.

```text
/
├── apps/
│   ├── frontend/         # Next.js web application
│   └── backend/          # AWS Lambda services
├── packages/
│   ├── shared-types/     # TypeScript Interfaces (Tasks, Users, Campaigns)
│   ├── ui/               # Shadcn UI component library
│   ├── validation/       # Zod schemas for API validation
│   └── analytics/        # Core performance calculation logic
├── docs/                 # Documentation (this folder)
├── infrastructure/       # Serverless configs, IaC (AWS)
├── scripts/              # Migration and dev utility scripts
└── .github/              # CI/CD pipelines
```

## 3. Layer Architecture
1. **Client Layer**: Next.js UI rendering. Uses Zustand for local UI state and TanStack Query for server state caching and synchronization.
2. **API/Gateway Layer**: AWS API Gateway routes HTTP requests securely to specific Lambda functions.
3. **Service Layer (Lambdas)**: 
   - Task API (CRUD, Handoff logic, Completion flows)
   - Notification Service (Triggered by EventBridge for crons like overdue tasks)
   - Analytics Service (Aggregating Firestore data)
   - Integrations Service (Google Workspace bindings)
4. **Data Layer**: Firebase Firestore for core persistence (Tasks, Users). Firebase Storage for BLOBs (Images, PDFs).
5. **AI Intelligence Layer**: Gemini interfaces with the backend exclusively through specialized MCP endpoints. Gemini acts as an analyst querying specific functions (e.g., `get_workload_distribution()`) rather than running raw DB queries.
