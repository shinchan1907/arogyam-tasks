# Arogyam Digital Operations OS (ADOS)

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Architecture](https://img.shields.io/badge/architecture-Serverless-orange.svg)
![Cost](https://img.shields.io/badge/infrastructure_cost-~%E2%82%B90%2Fmonth-success.svg)

ADOS is an internal, highly specialized Digital Operations Operating System designed exclusively for Arogyam's Digital Department. It scales flawlessly to manage the workflow, handoffs, and performance of 10-15 team members across SEO, Ads, Content, Graphic Design, Video Editing, and more.

---

## 🌟 Key Features

* **Advanced Handoff Engine**: First-class workflow for passing tasks across disciplines. Enforces accept/reject protocols, requires rejection reasons, and maintains an immutable audit trail.
* **Tiered Task Completion**:
  * **Tier 1**: Self-complete tasks for routine operations.
  * **Tier 2**: High-stakes tasks that automatically move to `PENDING_REVIEW` and require Manager/Admin acknowledgement.
* **Contribution Tracking**: Rewards every participant in a task's lifecycle, ensuring content writers get credit even if the video editor closes the task.
* **Performance & Workload Engine**: Tracks actual velocity, capacity, overdue rates, and bottlenecks instead of vanity metrics.
* **AI Insights Engine (Digital Ops Analyst)**: Powered by Gemini 1.5 Pro and an internal MCP Layer. Managers can chat with the AI to receive automated weekly summaries, handoff failure analyses, and workload rebalancing suggestions based on live data.
* **Modern Premium UI**: Built with Next.js, TailwindCSS, and Zustand. Features a stunning dark-mode glassmorphic aesthetic, drag-and-drop Kanban boards, and micro-animations.

---

## 🏗 Technology Stack

* **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS, Shadcn UI, Zustand, TanStack Query, `@hello-pangea/dnd`.
* **Backend**: Node.js, AWS Lambda, Amazon API Gateway, Serverless Framework.
* **Database & Storage**: Firebase Firestore (NoSQL), Firebase Storage.
* **Auth & Realtime**: Firebase Authentication (Google SSO), Firebase Realtime DB, Firebase Cloud Messaging.
* **AI Intelligence**: Google Gemini API via custom Model Context Protocol (MCP) server.

---

## 📂 Monorepo Structure

```text
/
├── apps/
│   ├── frontend/         # Next.js web application (Vercel)
│   └── backend/          # AWS Lambda services (Serverless Framework)
├── packages/
│   ├── shared-types/     # Shared TypeScript interfaces
│   ├── ui/               # Shared UI component library
│   ├── validation/       # Zod schemas
│   └── analytics/        # Performance calculation logic
├── docs/                 # PRDs, Architecture, and DB schema designs
└── infrastructure/       # IaC and Firebase config scripts
```

---

## 🚀 Detailed Step-by-Step Deployment Guide

ADOS is architected to utilize free-tier services, bringing infrastructure costs as close to ₹0/month as possible. 

### Prerequisites
* Node.js v20+ and `npm` installed.
* A Google Cloud / Firebase Account.
* An AWS Account.
* A Vercel Account.
* A Gemini API Key from Google AI Studio.

---

### Step 1: Firebase Configuration (Database & Auth)

1. **Create Project**: Go to the [Firebase Console](https://console.firebase.google.com/), click **Add Project**, and name it `arogyam-ados`.
2. **Enable Authentication**:
   - Go to **Build > Authentication > Get Started**.
   - Enable **Google** as a sign-in provider. Restrict the domain to `@arogyam.com` if applicable.
3. **Enable Firestore**:
   - Go to **Build > Firestore Database > Create Database**.
   - Start in **Production Mode** and select the `asia-south1` (Mumbai) region.
4. **Enable Firebase Storage**:
   - Go to **Build > Storage > Get Started**.
5. **Generate Service Account Key**:
   - Go to **Project Settings > Service Accounts**.
   - Click **Generate new private key**. Download the JSON file. You will need these credentials for the AWS Backend.

---

### Step 2: AWS Setup (Backend Preparations)

1. **Create an IAM User**:
   - Go to the [AWS IAM Console](https://console.aws.amazon.com/iam/).
   - Create a user named `serverless-deployer`.
   - Attach the `AdministratorAccess` policy (or narrow it down to Lambda, API Gateway, CloudFormation, S3, and IAM privileges).
   - Create an **Access Key**. Save the `Access Key ID` and `Secret Access Key`.
2. **Configure Local AWS Profile**:
   ```bash
   aws configure
   # Enter the Access Key, Secret Key, and set region to ap-south-1
   ```

---

### Step 3: Backend Deployment (AWS Lambda)

The backend is deployed using the Serverless Framework.

1. **Install Serverless Framework globally**:
   ```bash
   npm install -g serverless
   ```
2. **Navigate to Backend**:
   ```bash
   cd apps/backend
   npm install
   ```
3. **Set Environment Variables**:
   Create a `.env` file inside `apps/backend/` and populate it using the Firebase Service Account JSON from Step 1:
   ```env
   FIREBASE_PROJECT_ID="arogyam-ados"
   FIREBASE_CLIENT_EMAIL="firebase-adminsdk-xxx@arogyam-ados.iam.gserviceaccount.com"
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
   ```
4. **Deploy to AWS**:
   ```bash
   serverless deploy --stage prod
   ```
5. **Save the API Gateway URLs**: Once deployed, the console will output the API endpoints (e.g., `https://xyz.execute-api.ap-south-1.amazonaws.com/api/v1/tasks`). Save this base URL.

---

### Step 4: Frontend Deployment (Vercel)

1. **Navigate to Frontend**:
   ```bash
   cd apps/frontend
   npm install
   ```
2. **Set Environment Variables**:
   Create a `.env.local` file inside `apps/frontend/`:
   ```env
   NEXT_PUBLIC_API_BASE_URL="https://xyz.execute-api.ap-south-1.amazonaws.com"
   NEXT_PUBLIC_FIREBASE_API_KEY="your-web-api-key"
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="arogyam-ados.firebaseapp.com"
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="arogyam-ados"
   GEMINI_API_KEY="your-google-gemini-key"
   ```
3. **Deploy via Vercel CLI or Dashboard**:
   - Push your repository to GitHub.
   - Go to [Vercel](https://vercel.com/), click **Add New Project**, and import the GitHub repository.
   - Set the **Framework Preset** to Next.js.
   - Set the **Root Directory** to `apps/frontend`.
   - Add all the environment variables from your `.env.local` into the Vercel dashboard.
   - Click **Deploy**.

---

### Step 5: Post-Deployment Steps

1. **Initialize Admin User**:
   - Log into the deployed frontend URL using your Google Account.
   - Manually go to the Firebase Firestore console, find your user document in the `users` collection, and change the `role` field from `MEMBER` to `ADMIN`.
2. **Set up EventBridge Cron**:
   - The backend `analyticsCron` function is already configured in `serverless.yml` to run at midnight. AWS EventBridge will automatically trigger it to aggregate daily stats.

---

## 🔮 Future Integrations Roadmap
Because ADOS is built utilizing Clean Architecture, integrating external systems relies simply on adding new Lambda Services:
* **Google Workspace**: Attach Google Drive files directly to tasks; 2-way sync due dates to Google Calendar.
* **Shopify / E-Commerce**: Trigger ADOS tasks automatically when large B2B orders arrive.
* **Meta & Google Ads**: Pull live ad-spend health into the ADOS Campaign dashboard.
