import { create } from 'zustand';

export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'PENDING_REVIEW' | 'COMPLETED';

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: TaskStatus;
  tier: 1 | 2;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
}

interface KanbanState {
  tasks: Task[];
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  setTasks: (tasks: Task[]) => void;
}

export const useKanbanStore = create<KanbanState>((set) => ({
  tasks: [
    { id: 't1', title: 'Design Landing Page V2', assignee: 'Ankit', status: 'TODO', tier: 2, priority: 'HIGH' },
    { id: 't2', title: 'Write SEO Copy for Blog', assignee: 'Rohit', status: 'IN_PROGRESS', tier: 1, priority: 'MEDIUM' },
    { id: 't3', title: 'Setup Meta Ads Campaign', assignee: 'Priya', status: 'TODO', tier: 2, priority: 'URGENT' },
    { id: 't4', title: 'Weekly Analytics Reporting', assignee: 'Neha', status: 'COMPLETED', tier: 1, priority: 'LOW' },
    { id: 't5', title: 'Finalize Branding Assets', assignee: 'Ankit', status: 'PENDING_REVIEW', tier: 2, priority: 'HIGH' },
  ],
  moveTask: (taskId, newStatus) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t)
  })),
  setTasks: (tasks) => set({ tasks }),
}));
