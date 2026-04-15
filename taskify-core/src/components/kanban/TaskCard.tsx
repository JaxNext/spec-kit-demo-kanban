'use client';

import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { Task, User, Priority, TaskStatus } from '@prisma/client';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TaskCardProps {
  task: Task & { assignee?: User | null };
  currentUserId: string | null;
}

const PRIORITY_COLORS: Record<Priority, string> = {
  LOW: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  MEDIUM: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  HIGH: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

/**
 * Individual Kanban Task Card.
 * Implementation of FR-006: Highlights tasks assigned to the current user.
 */
export function TaskCard({ task, currentUserId }: TaskCardProps) {
  const isAssignedToMe = currentUserId === task.assigneeId;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "group relative bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing",
        // FR-006: Highlight logic (Indigo 2px border)
        isAssignedToMe && "border-indigo-500 border-2 shadow-indigo-100",
        isDragging && "z-50 shadow-2xl rotate-2"
      )}
      id={`task-card-${task.id}`}
    >
      {/* FR-006: Side accent bar */}
      {isAssignedToMe && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l-xl" />
      )}

      <div className="flex flex-col gap-3">
        {/* Header: Priority Badge */}
        <div className="flex items-center justify-between">
          <span className={cn(
            "text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider",
            PRIORITY_COLORS[task.priority]
          )}>
            {task.priority}
          </span>
          <div className="text-[10px] text-slate-400 font-medium">
            {new Date(task.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
        </div>

        {/* Footer: Assignee & Meta */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-50 dark:border-slate-800/50 mt-1">
          <div className="flex items-center gap-1.5">
            {task.assignee ? (
              <div 
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white shadow-sm",
                  isAssignedToMe ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-600"
                )}
                title={task.assignee.name}
              >
                {task.assignee.name.charAt(0)}
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-[10px] text-slate-400">
                ?
              </div>
            )}
            <span className="text-[10px] text-slate-400 font-medium">
              {task.assignee?.name ?? 'Unassigned'}
            </span>
          </div>

          {/* Comment Count Placeholder */}
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
