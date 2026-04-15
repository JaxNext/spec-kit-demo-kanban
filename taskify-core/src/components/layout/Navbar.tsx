'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useUserSession } from '@/hooks/useUserSession';

interface NavbarProps {
  userName?: string;
}

/**
 * Global navigation bar with simulated user display and logout.
 * Per spec §FR-011: Preserves localStorage state on logout.
 */
export function Navbar({ userName }: NavbarProps) {
  const router = useRouter();
  const { logout } = useUserSession();

  function handleSwitchUser() {
    logout();
    router.push('/');
  }

  return (
    <header className="bg-slate-900 border-b border-slate-700/60 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href="/projects"
            className="flex items-center gap-2 group"
            id="nav-logo"
          >
            <div className="w-7 h-7 bg-indigo-500 rounded-md flex items-center justify-center text-white font-bold text-sm group-hover:bg-indigo-400 transition-colors">
              T
            </div>
            <span className="font-semibold text-white text-sm tracking-wide">Taskify</span>
          </Link>

          {/* User Info + Actions */}
          <div className="flex items-center gap-3">
            {userName && (
              <div className="flex items-center gap-2 text-sm">
                <div className="w-7 h-7 bg-indigo-500/30 text-indigo-300 rounded-full flex items-center justify-center font-semibold text-xs">
                  {userName.charAt(0)}
                </div>
                <span className="text-slate-300 hidden sm:inline">{userName}</span>
              </div>
            )}
            <button
              id="btn-switch-user"
              onClick={handleSwitchUser}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-700/60 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-all duration-150"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Switch User
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
