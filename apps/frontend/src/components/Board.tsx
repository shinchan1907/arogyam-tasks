"use client";

import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { useKanbanStore, TaskStatus } from '@/store/kanbanStore';
import Column from './Column';

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'TODO', title: 'To Do' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'PENDING_REVIEW', title: 'Pending Review' },
  { id: 'COMPLETED', title: 'Completed' },
];

export default function Board() {
  const { tasks, moveTask } = useKanbanStore();

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    
    // Dropped outside the list
    if (!destination) return;
    
    // Dropped in the same place
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    
    moveTask(draggableId, destination.droppableId as TaskStatus);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 h-full overflow-x-auto pb-4 items-start scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {COLUMNS.map(col => (
          <Column 
            key={col.id} 
            id={col.id} 
            title={col.title} 
            tasks={tasks.filter(t => t.status === col.id)} 
          />
        ))}
      </div>
    </DragDropContext>
  );
}
