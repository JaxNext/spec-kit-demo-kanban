'use client';

import { useState } from 'react';
import { useToast } from '@/components/ui/Toast';

interface CommentInputProps {
  taskId: string;
  onCommentAdded: (comment: any) => void;
}

export function CommentInput({ taskId, onCommentAdded }: CommentInputProps) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || busy) return;

    setBusy(true);
    try {
      const res = await fetch(`/api/tasks/${taskId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error('Failed to post comment');

      const newComment = await res.json();
      onCommentAdded(newComment);
      setText('');
      toast('Comment added');
    } catch (err) {
      toast('Failed to add comment', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none h-24"
        disabled={busy}
      />
      <div className="flex justify-end mt-2">
        <button
          type="submit"
          disabled={!text.trim() || busy}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {busy ? 'Posting...' : 'Post Comment'}
        </button>
      </div>
    </form>
  );
}
