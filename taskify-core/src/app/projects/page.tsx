'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useUserSession } from '@/hooks/useUserSession';
import { Navbar } from '@/components/layout/Navbar';
import { User, Project } from '@prisma/client';

type ProjectWithCount = Project & { _count: { memberships: number } };

const PROJECT_COLORS = [
  { bg: 'bg-violet-500/10', border: 'border-violet-500/30', dot: 'bg-violet-500', text: 'text-violet-400' },
  { bg: 'bg-blue-500/10', border: 'border-blue-500/30', dot: 'bg-blue-500', text: 'text-blue-400' },
  { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', dot: 'bg-emerald-500', text: 'text-emerald-400' },
];

export default function ProjectsPage() {
  const router = useRouter();
  const { userId, isHydrated } = useUserSession();
  const [projects, setProjects] = useState<ProjectWithCount[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Redirect if no user selected
  useEffect(() => {
    if (isHydrated && !userId) {
      router.replace('/');
    }
  }, [isHydrated, userId, router]);

  useEffect(() => {
    if (!isHydrated || !userId) return;
    fetch('/api/projects')
      .then((r) => r.json())
      .then((data) => {
        setProjects(data.projects ?? []);
        const found = (data.users ?? []).find((u: User) => u.id === userId);
        setUser(found ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [isHydrated, userId]);

  if (!isHydrated || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="animate-pulse text-indigo-300">Loading projects…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar userName={user?.name} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="mb-8">
          <p className="text-indigo-400 text-sm font-medium mb-1">
            Signed in as {user?.name}
          </p>
          <h1 className="text-3xl font-bold text-white tracking-tight">Projects</h1>
          <p className="text-slate-400 text-sm mt-1">
            Select a project to open its Kanban board.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => {
            const color = PROJECT_COLORS[index % PROJECT_COLORS.length];
            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                id={`project-card-${project.slug}`}
                className={`group block ${color.bg} border ${color.border} rounded-2xl p-6 hover:scale-[1.02] transition-all duration-200 hover:shadow-xl hover:shadow-black/30`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-3 h-3 rounded-full ${color.dot} mt-1`} />
                  <span className={`text-xs font-semibold ${color.text} bg-white/5 px-2 py-0.5 rounded-full`}>
                    {project._count.memberships} members
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors mb-1">
                  {project.name}
                </h2>
                <p className="text-slate-400 text-sm line-clamp-2">
                  {project.description ?? 'No description.'}
                </p>
                <div className="mt-4 flex items-center gap-1 text-xs text-slate-500 group-hover:text-indigo-400 transition-colors">
                  Open board
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
