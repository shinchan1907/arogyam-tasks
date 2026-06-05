"use client";

import { Draggable } from '@hello-pangea/dnd';
import { Task } from '@/store/kanbanStore';
import { ArrowRightLeft, CheckCircle2 } from 'lucide-react';

export default function TaskCard({ task, index }: { task: Task; index: number }) {
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'URGENT': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
      case 'HIGH': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'MEDIUM': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case 'LOW': return 'text-zinc-400 bg-zinc-400/10 border-zinc-400/20';
    }
  };

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`interactive-card glass-panel p-4 bg-zinc-900/90 border-white/10 select-none ${
            snapshot.isDragging ? 'shadow-2xl shadow-primary/20 scale-105 border-primary/50' : ''
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <span className={`text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-wider ${getPriorityColor()}`}>
              {task.priority}
            </span>
            {task.tier === 2 && (
              <span className="flex items-center gap-1 text-[10px] text-accent bg-accent/10 px-2 py-1 rounded font-medium border border-accent/20">
                <CheckCircle2 size={12} /> Ack Req.
              </span>
            )}
          </div>
          
          <h4 className="font-medium text-[15px] leading-snug mb-4 text-zinc-100">{task.title}</h4>
          
          <div className="flex justify-between items-center pt-3 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[10px] font-bold text-white shadow-md">
                {task.assignee.charAt(0)}
              </div>
              <span className="text-xs font-medium text-zinc-400">{task.assignee}</span>
            </div>
            
            <div className="flex gap-2">
              <button 
                className="p-1.5 hover:bg-accent/20 rounded-md transition-colors text-zinc-500 hover:text-accent border border-transparent hover:border-accent/30"
                title="Initiate Handoff"
                onClick={(e) => {
                  e.stopPropagation();
                  alert(`Initiating Handoff workflow for: ${task.title}\n\nIn production, this opens the Handoff Modal to select the next assignee and write a mandatory note.`);
                }}
              >
                <ArrowRightLeft size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
}
