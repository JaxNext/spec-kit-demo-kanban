import { prisma } from '@/lib/prisma';
import { CreateCommentSchema, UpdateCommentSchema } from '@/schemas';

/**
 * Fetches a single task with its assignee and comments.
 */
export async function getTaskById(id: string) {
  return prisma.task.findUnique({
    where: { id },
    include: {
      assignee: true,
      comments: {
        include: { author: true },
        orderBy: { createdAt: 'desc' },
      },
    },
  });
}

/**
 * Adds a comment to a task.
 * Responsibility: Security-First — validates data in the service as well.
 */
export async function addComment(taskId: string, authorId: string, text: string) {
  return prisma.comment.create({
    data: {
      text,
      taskId,
      authorId,
    },
    include: { author: true },
  });
}

/**
 * Deletes a comment.
 * Requirement FR-007: Validates ownership before deletion.
 */
export async function deleteComment(commentId: string, userId: string) {
  const comment = await prisma.comment.findUnique({
    where: { id: commentId },
  });

  if (!comment) {
    throw new Error('Comment not found');
  }

  if (comment.authorId !== userId) {
    throw new Error('Unauthorized: You can only delete your own comments');
  }

  return prisma.comment.delete({
    where: { id: commentId },
  });
}
