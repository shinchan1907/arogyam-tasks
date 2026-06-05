# Product Requirements Document: Arogyam Digital Operations OS (ADOS)

## 1. Project Overview
ADOS is an internal Digital Operations OS designed specifically for Arogyam's Digital Department (team size: 10–15 users). It is not a generic task manager but the central operating system for all digital work (Website, SEO, Ads, Content, Design, Video, Product Launches, etc.).

## 2. Core Objectives & Problems Solved
- **Accountability & Task Ownership**: Clear visibility into who owns what and preventing tasks from falling through the cracks.
- **Handoff Tracking**: Formalizing the relay flow of work across team members to track multi-stage delivery.
- **Performance & Analytics**: Generating meaningful metrics (velocity, workload, handoff success) over vanity metrics.
- **Workload Balancing**: Automatically identifying capacity constraints and overloaded team members.

## 3. Key Constraints
- **Cost**: Near ₹0/month infrastructure cost.
- **Architecture**: Serverless, free-tier friendly, highly maintainable, and seamlessly scalable.

## 4. User Roles
1. **Admin**: Full system control and overarching visibility.
2. **Manager**: Department management, review acknowledgements, workload balancing.
3. **Member**: Normal work access, execution, and handoffs.
4. **Viewer**: Read-only access to dashboards.

## 5. Core Modules
- **Authentication & User Mgmt**: Secure identity management and role assignments.
- **Campaign Management**: Hierarchical tracking (Campaign -> Tasks -> Subtasks) with auto-calculated health.
- **Task Management & Kanban**: Specialized fields, attachments, statuses, and drag-and-drop boards.
- **Task Handoff Engine**: First-class workflow for passing work (Accept/Reject, mandatory rejection reasons, history log).
- **Contribution Tracking**: Multi-user credit for a single task's lifecycle (rewarding everyone in the chain, not just the closer).
- **Task Completion Tiers**:
  - *Tier 1 (Self Complete)*: Routine, internal tasks. Closes instantly and logs to analytics.
  - *Tier 2 (Ack Required)*: High-stakes, client-facing tasks. Requires manager review (with 24h auto-close fallback).
- **Performance & Workload Engine**: Tracking tasks completed, overdue rates, handoff acceptance, workload score, and velocity.
- **AI Insights Engine**: Gemini-powered "Digital Operations Analyst" using an internal MCP layer to provide actionable recommendations (e.g., workload rebalancing, bottleneck detection).
- **Audit & Reporting**: Comprehensive history tracking and specialized dashboards tailored per role.
- **Future Integrations Layer**: Built to easily plug in Google Workspace, Meta Ads, Shopify, etc.
