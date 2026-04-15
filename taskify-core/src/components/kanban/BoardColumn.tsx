'use client';

import { useDroppable } from '@dnd-kit/core';
import { Task, User, TaskStatus } from '@prisma/client';
import { TaskCard } from './TaskCard';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface BoardColumnProps {
  id: TaskStatus;
  title: string;
  tasks: (Task & { assignee?: User | null })[];
  currentUserId: string | null;
}

const COLUMN_COLORS: Record<TaskStatus, { bg: string; dot: string; text: string }> = {
  TODO: { bg: 'bg-slate-100/50', dot: 'bg-slate-400', text: 'text-slate-600' },
  IN_PROGRESS: { bg: 'bg-blue-50/50', dot: 'bg-blue-500', text: 'text-blue-700' },
  IN_REVIEW: { bg: 'bg-amber-50/50', dot: 'bg-amber-500', text: 'text-amber-700' },
  DONE: { bg: 'bg-emerald-50/50', dot: 'bg-emerald-500', text: 'text-emerald-700' },
};

/**
 * Kanban Column component.
 */
export function BoardColumn({ id, title, tasks, currentUserId }: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  });

  const colors = COLUMN_COLORS[id];

  return (
    <div 
      className={cn(
        "flex flex-col w-80 min-w-80 h-full rounded-2xl p-4 transition-colors duration-200",
        colors.bg,
        isOver && "bg-indigo-100/50 ring-2 ring-indigo-200/50"
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full", colors.dot)} />
          <h2 className={cn("text-xs font-bold uppercase tracking-widest", colors.text)}>
            {title}
          </h2>
          <span className="bg-white px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-400 shadow-sm border border-slate-100">
            {tasks.length}
          </span>
        </div>
        
        {/* FR-012: Add task trigger */}
        <button 
          id={`add-task-${id}`}
          onClick={() => (window as any).openCreateModal?.(id)}
          className="p-1 hover:bg-white rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
          title="Add task"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Drop Zone / Task List */}
      <div 
        ref={setNodeRef}
        className="flex-1 space-y-3 overflow-y-auto pb-20 custom-scrollbar"
      >
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            currentUserId={currentUserId} 
          />
        ))}

        {tasks.length === 0 && !isOver && (
          <div className="flex items-center justify-center py-10 border-2 border-dashed border-slate-200 rounded-xl bg-white/30">
            <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tighter">
              No tasks
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
