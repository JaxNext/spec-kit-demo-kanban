'use client';

import { useState, useEffect } from 'react';
import { Task, User, Priority, TaskStatus } from '@prisma/client';
import { CommentInput } from './CommentInput';
import { CommentList } from './CommentList';
import { useToast } from '@/components/ui/Toast';

interface TaskDetailsModalProps {
  taskId: string;
  onClose: () => void;
  onUpdate?: () => void;
}

/**
 * Task Details Modal.
 * Requirement FR-007: Ownership of comments.
 * Requirement FR-013: Close if task deleted (Simulated Conflict).
 */
export function TaskDetailsModal({ taskId, onClose, onUpdate }: TaskDetailsModalProps) {
  const [task, setTask] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await fetch(`/api/tasks/${taskId}`);
        if (!res.ok) {
          if (res.status === 404) {
            // FR-013: Task deleted by another persona
            toast('Task has been deleted by another user', 'error');
            onClose();
            return;
          }
          throw new Error('Failed to fetch task');
        }
        const data = await res.json();
        setTask(data);
      } catch (err) {
        toast('Error loading task details', 'error');
        onClose();
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [taskId, onClose, toast]);

  if (loading) return null;
  if (!task) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                {task.status.replace('_', ' ')}
              </span>
              <span className="text-slate-300 text-xs">/</span>
              <span className="text-slate-400 text-xs">Task-{task.id.substring(0, 4)}</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{task.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={async () => {
                if (confirm('Delete this task?')) {
                  const res = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
                  if (res.ok) {
                    toast('Task deleted');
                    onClose();
                    window.location.reload(); // Refresh to update board
                  }
                }
              }}
              className="p-1 hover:bg-rose-50 rounded-lg text-slate-300 hover:text-rose-500 transition-colors"
              title="Delete task"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {/* DescriptionSection */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Description
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              {task.description || 'No description provided.'}
            </p>
          </section>

          {/* Metadata Section */}
          <section className="grid grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Assignee</h4>
              <div className="flex items-center gap-2">
                {task.assignee ? (
                  <>
                    <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] font-bold text-white">
                      {task.assignee.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{task.assignee.name}</span>
                  </>
                ) : (
                  <span className="text-sm text-slate-400 italic">Unassigned</span>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Priority</h4>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border uppercase tracking-tighter ${
                task.priority === 'HIGH' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                task.priority === 'MEDIUM' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                'bg-slate-50 text-slate-600 border-slate-100'
              }`}>
                {task.priority}
              </span>
            </div>
          </section>

          {/* Comments Section */}
          <section>
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
              Activity
            </h3>
            
            <CommentInput 
              taskId={taskId} 
              onCommentAdded={(newComment) => {
                setTask((prev: any) => ({
                  ...prev,
                  comments: [newComment, ...(prev.comments || [])]
                }));
              }} 
            />

            <div className="mt-8 border-t border-slate-100 pt-6">
              <CommentList 
                comments={task.comments || []} 
                onCommentDeleted={(id) => {
                  setTask((prev: any) => ({
                    ...prev,
                    comments: prev.comments.filter((c: any) => c.id !== id)
                  }));
                }}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
