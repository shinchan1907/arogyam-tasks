"use client";

import { Droppable } from '@hello-pangea/dnd';
import { Task } from '@/store/kanbanStore';
import TaskCard from './TaskCard';

interface ColumnProps {
  id: string;
  title: string;
  tasks: Task[];
}

export default function Column({ id, title, tasks }: ColumnProps) {
  return (
    <div className="glass-panel flex-shrink-0 w-[340px] h-full max-h-full flex flex-col bg-black/40 border-white/5">
      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            id === 'TODO' ? 'bg-zinc-400' :
            id === 'IN_PROGRESS' ? 'bg-accent' :
            id === 'PENDING_REVIEW' ? 'bg-orange-400' : 'bg-primary'
          }`} />
          <h3 className="font-semibold text-white/90">{title}</h3>
        </div>
        <span className="bg-white/10 text-xs px-2.5 py-0.5 rounded-full font-medium text-white/80">{tasks.length}</span>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 p-3 overflow-y-auto flex flex-col gap-3 transition-colors duration-200 ${
              snapshot.isDraggingOver ? 'bg-white/[0.04]' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
