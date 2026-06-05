export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'ADMIN' | 'MANAGER' | 'MEMBER' | 'VIEWER';
  department: string;
  isActive: boolean;
  metrics?: {
    activeTasks: number;
    velocityScore: number;
    capacity: number;
  };
}

export interface Task {
  id: string;
  title: string;
  description: string;
  campaignId: string;
  assigneeId: string;
  creatorId: string;
  status: 'BACKLOG' | 'TODO' | 'IN_PROGRESS' | 'WAITING' | 'PENDING_REVIEW' | 'COMPLETED' | 'ARCHIVED';
  tier: 1 | 2;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  estimatedHours: number;
  actualHours: number;
  dueDate: string; // ISO string format
  contributors: string[];
  attachments?: { url: string; name: string; type: string }[];
}

export interface Handoff {
  id: string;
  taskId: string;
  fromUserId: string;
  toUserId: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  note: string;
  rejectionReason?: string;
  timestamp: string; // ISO string format
}

export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'PAUSED';
  healthScore: number;
  completionPercentage: number;
  managerId: string;
}

export interface ActivityLog {
  id: string;
  entityId: string;
  actorId: string;
  action: 'CREATED' | 'UPDATED' | 'STATUS_CHANGE' | 'HANDOFF_INITIATED' | 'HANDOFF_ACCEPTED' | 'HANDOFF_REJECTED' | 'ACKNOWLEDGED';
  metadata: Record<string, any>;
  timestamp: string;
}
