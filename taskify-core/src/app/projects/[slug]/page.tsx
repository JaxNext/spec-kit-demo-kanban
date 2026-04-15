import { notFound, redirect } from 'next/navigation';
import { getProjectBySlug } from '@/services/projectService';
import { getSimulatedUser } from '@/lib/auth-sim';
import { Navbar } from '@/components/layout/Navbar';
import { BoardClient } from '@/components/kanban/BoardClient';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Kanban Board Page.
 * Fetches project and tasks on the server (SSR) then hydrates the DnD board.
 */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  // Simulated Auth: If no persona detected in storage-driven simulation,
  // we usually rely on client-side redirect, but here we check for the ID.
  // Note: getSimulatedUser usually looks for headers, which won't be there 
  // until we implement the API side. For now, we fetch as guest or owner.
  
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Pre-mapping users for the navbar (Alice is default if no specific user detected at server level)
  const users = project.memberships.map(m => m.user);

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar - UserName will be set client-side by hydrated Navbar component */}
      <Navbar />

      <div className="max-w-[1600px] mx-auto pt-8 pb-4">
        {/* Project Header */}
        <div className="mb-8 px-4 sm:px-6 lg:px-8 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-1">
              <span className="bg-slate-100 px-2 py-0.5 rounded uppercase tracking-tighter">Project</span>
              <span className="text-slate-300">/</span>
              <span>{project.slug}</span>
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              {project.name}
            </h1>
            {project.description && (
              <p className="text-sm text-slate-500 mt-2 max-w-2xl">
                {project.description}
              </p>
            )}
          </div>

          {/* Member Avatars */}
          <div className="flex -space-x-2 overflow-hidden">
            {project.memberships.slice(0, 5).map((m) => (
              <div
                key={m.userId}
                className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600"
                title={m.user.name}
              >
                {m.user.name.charAt(0)}
              </div>
            ))}
            {project.memberships.length > 5 && (
              <div className="flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-white bg-slate-100 text-[10px] font-bold text-slate-400">
                +{project.memberships.length - 5}
              </div>
            )}
          </div>
        </div>

        {/* The Kanban Board */}
        <BoardClient initialTasks={project.tasks} projectId={project.id} />
      </div>
    </div>
  );
}
