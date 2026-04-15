'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
  defaultDropAnimationSideEffects,
} from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Task, User, TaskStatus } from '@prisma/client';
import { BoardColumn } from './BoardColumn';
import { TaskCard } from './TaskCard';
import { useUserSession } from '@/hooks/useUserSession';
import { TaskDetailsModal } from './TaskDetailsModal';
import { ToastProvider, useToast } from '@/components/ui/Toast';

interface BoardClientProps {
  initialTasks: (Task & { assignee?: User | null })[];
  projectId: string;
}

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'TODO', title: 'To Do' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'IN_REVIEW', title: 'In Review' },
  { id: 'DONE', title: 'Done' },
];

function BoardInner({ initialTasks, projectId }: BoardClientProps) {
  const { userId } = useUserSession();
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTask, setActiveTask] = useState<(Task & { assignee?: User | null }) | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [createStatus, setCreateStatus] = useState<TaskStatus | null>(null);
  const { toast } = useToast();

  // Expose modal trigger to columns via window (simple for this simulation)
  useEffect(() => {
    (window as any).openCreateModal = (status: TaskStatus) => setCreateStatus(status);
    return () => { delete (window as any).openCreateModal; };
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5, // Allows click to pass through if not dragged
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Filter tasks by column
  const tasksByColumn = useMemo(() => {
    return COLUMNS.reduce((acc, col) => {
      acc[col.id] = tasks.filter((t) => t.status === col.id);
      return acc;
    }, {} as Record<TaskStatus, typeof tasks>);
  }, [tasks]);

  function handleDragStart(event: DragStartEvent) {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveTask(null);

    // If no drag happened, it's a click
    if (!over) {
      setSelectedTaskId(active.id as string);
      return;
    }

    const taskId = active.id as string;
    const overId = over.id as TaskStatus | string;

    const overStatus = COLUMNS.some(c => c.id === overId) 
      ? (overId as TaskStatus) 
      : tasks.find(t => t.id === overId)?.status;

    if (!overStatus) return;

    const task = tasks.find(t => t.id === taskId);
    if (!task || task.status === overStatus) return;

    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: overStatus } : t));

    try {
      const res = await fetch(`/api/tasks/${taskId}/move`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: overStatus }),
      });

      if (!res.ok) throw new Error();
      toast(`Task moved to ${overStatus.replace('_', ' ')}`);
    } catch (error) {
      toast('Failed to move task', 'error');
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: task.status } : t));
    }
  }

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-6 h-[calc(100vh-12rem)] overflow-x-auto pb-6 px-4 sm:px-6 lg:px-8">
          {COLUMNS.map((col) => (
            <BoardColumn
              key={col.id}
              id={col.id}
              title={col.title}
              tasks={tasksByColumn[col.id]}
              currentUserId={userId}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={{
          sideEffects: defaultDropAnimationSideEffects({
            styles: { active: { opacity: '0.4' } },
          }),
        }}>
          {activeTask ? (
            <TaskCard task={activeTask} currentUserId={userId} />
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Task Details Modal */}
      {selectedTaskId && (
        <TaskDetailsModal 
          taskId={selectedTaskId} 
          onClose={() => setSelectedTaskId(null)}
          onUpdate={() => {
            // Force re-fetch or use state sync
          }}
        />
      )}

      {/* Create Task Modal */}
      {createStatus && (
        <CreateTaskModal 
          projectId={projectId}
          initialStatus={createStatus}
          onClose={() => setCreateStatus(null)}
          onSuccess={(newTask) => {
            setTasks(prev => [...prev, newTask]);
            setCreateStatus(null);
          }}
        />
      )}
    </>
  );
}

export function BoardClient(props: BoardClientProps) {
  return (
    <ToastProvider>
      <BoardInner {...props} />
    </ToastProvider>
  );
}
