'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUserSession } from '@/hooks/useUserSession';
import { User } from '@prisma/client';

const ROLE_LABELS: Record<string, string> = {
  PRODUCT_MANAGER: 'Product Manager',
  ENGINEER: 'Engineer',
};

const AVATAR_COLORS = [
  'bg-violet-500',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-amber-500',
  'bg-rose-500',
];

export default function UserPickerPage() {
  const router = useRouter();
  const { setUserId, isHydrated } = useUserSession();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selecting, setSelecting] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => r.json())
      .then((data) => {
        setUsers(data.users ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  async function handleSelect(user: User) {
    setSelecting(user.id);
    setUserId(user.id);
    router.push('/projects');
  }

  if (!isHydrated || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950">
        <div className="animate-pulse text-indigo-300 text-lg font-medium tracking-wide">
          Loading Taskify…
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950 p-6">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wider uppercase">
            Team Simulation
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            Welcome to Taskify
          </h1>
          <p className="text-slate-400 text-sm">
            Select your user to get started. No password required.
          </p>
        </div>

        {/* User Cards */}
        <div className="space-y-3">
          {users.map((user, index) => (
            <button
              key={user.id}
              id={`user-picker-${user.id}`}
              onClick={() => handleSelect(user)}
              disabled={!!selecting}
              className="w-full flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-400/50 rounded-xl px-5 py-4 transition-all duration-200 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {/* Avatar */}
              <div
                className={`w-11 h-11 rounded-full ${AVATAR_COLORS[index % AVATAR_COLORS.length]} flex items-center justify-center text-white font-bold text-lg flex-shrink-0 group-hover:scale-110 transition-transform`}
              >
                {user.name.charAt(0)}
              </div>
              {/* Info */}
              <div className="text-left flex-1">
                <p className="font-semibold text-white text-base group-hover:text-indigo-300 transition-colors">
                  {user.name}
                </p>
                <p className="text-slate-400 text-xs mt-0.5">
                  {ROLE_LABELS[user.role] ?? user.role}
                </p>
              </div>
              {/* Arrow */}
              <div className="text-slate-500 group-hover:text-indigo-400 transition-colors">
                {selecting === user.id ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
