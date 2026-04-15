import { NextResponse } from 'next/server';
import { getAllProjects, getAllUsers } from '@/services/projectService';

/**
 * GET /api/projects
 * Returns all projects with member counts.
 */
export async function GET() {
  try {
    const [projects, users] = await Promise.all([
      getAllProjects(),
      getAllUsers(),
    ]);
    return NextResponse.json({ projects, users });
  } catch (error) {
    console.error('[GET /api/projects]', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
