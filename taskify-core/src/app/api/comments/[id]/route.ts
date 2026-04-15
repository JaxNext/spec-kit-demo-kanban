import { NextRequest, NextResponse } from 'next/server';
import { requireSimulatedUser } from '@/lib/auth-sim';
import { deleteComment } from '@/services/commentService';

/**
 * DELETE /api/comments/[id]
 * Deletes a comment.
 * Requirement FR-007: Only the owner can delete their comment.
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const userId = await requireSimulatedUser();

    await deleteComment(id, userId);
    
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    if (error.message?.includes('not found')) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    console.error('[DELETE /api/comments/[id]]', error);
    return NextResponse.json(
      { error: 'Failed to delete comment' },
      { status: 500 }
    );
  }
}
