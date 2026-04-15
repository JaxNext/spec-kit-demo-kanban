'use client';

import { useToast } from '@/components/ui/Toast';
import { useUserSession } from '@/hooks/useUserSession';

interface Comment {
  id: string;
  text: string;
  author: { name: string; id: string };
  createdAt: string | Date;
}

interface CommentListProps {
  comments: Comment[];
  onCommentDeleted: (id: string) => void;
}

export function CommentList({ comments, onCommentDeleted }: CommentListProps) {
  const { userId } = useUserSession();
  const { toast } = useToast();

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this comment?')) return;

    try {
      const res = await fetch(`/api/comments/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      
      onCommentDeleted(id);
      toast('Comment deleted');
    } catch (err) {
      toast('Failed to delete comment', 'error');
    }
  }

  if (comments.length === 0) {
    return (
      <div className="py-10 text-center text-slate-400 text-xs italic">
        No comments yet. Be the first to start the discussion!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const isOwner = userId === comment.author.id;
        return (
          <div key={comment.id} className="flex gap-3 group">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 flex-shrink-0">
              {comment.author.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{comment.author.name}</span>
                <span className="text-[10px] text-slate-400">
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <div className="mt-1 text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100 relative">
                {comment.text}
                
                {/* ownership actions (FR-007) */}
                {isOwner && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="absolute top-2 right-2 text-rose-400 hover:text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Delete comment"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
