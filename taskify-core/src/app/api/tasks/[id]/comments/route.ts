import { NextRequest, NextResponse } from 'next/server';
import { requireSimulatedUser } from '@/lib/auth-sim';
import { addComment } from '@/services/commentService';
import { CreateCommentSchema } from '@/schemas';

/**
 * POST /api/tasks/[id]/comments
 * Adds a comment to a specific task.
 * Requirement FR-007: Associated with the current persona.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: taskId } = await params;
    const authorId = await requireSimulatedUser();
    const body = await request.json();

    // Validate text
    const parsed = CreateCommentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const comment = await addComment(taskId, authorId, parsed.data.text);
    return NextResponse.json(comment, { status: 201 });
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    console.error('[POST /api/tasks/[id]/comments]', error);
    return NextResponse.json(
      { error: 'Failed to add comment' },
      { status: 500 }
    );
  }
}
