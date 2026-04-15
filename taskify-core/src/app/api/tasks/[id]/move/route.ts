import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { MoveTaskSchema } from '@/schemas';

/**
 * PATCH /api/tasks/[id]/move
 * Moves a task to a new Kanban column.
 * Constitution: Security-First — validates input with Zod.
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Security-First: Validate input
    const parsed = MoveTaskSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Verify task exists
    const existing = await prisma.task.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    const updated = await prisma.task.update({
      where: { id },
      data: { status: parsed.data.status },
      include: { assignee: true },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('[PATCH /api/tasks/[id]/move]', error);
    return NextResponse.json(
      { error: 'Failed to move task' },
      { status: 500 }
    );
  }
}
