'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { sair } from '@/app/login/actions';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: 'home' },
  { label: 'Cursos', href: '/cursos-admin', icon: 'book' },
  { label: 'Ver como aluno', href: '/meus-cursos', icon: 'book' },
  { label: 'Alunos', href: '/alunos', icon: 'users' },
  { label: 'Usuários', href: '/usuarios', icon: 'users' },
  { label: 'Configurações', href: '/settings', icon: 'settings' },
];

const icons = {
  home: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  book: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  users: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  settings: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426-1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

// Casca visual do painel (client). O gate de sessão fica em app/(admin)/layout.tsx
// e em cada página/API, via lib/auth.ts.
export default function AdminShell({ children, userName, role }: { children: ReactNode; userName: string; role: string }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-col md:flex-row md:h-screen">
        <aside className="w-full md:w-64 bg-surface border-b md:border-b-0 md:border-r border-gray-100 flex flex-col">
          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="" width={40} height={40} className="rounded-xl" priority />
              <span className="font-bold text-xl text-base">Evolveacademy</span>
            </div>
          </div>

          <nav className="flex-1 p-2 md:p-4 flex md:flex-col gap-1 overflow-x-auto">
            {navItems.filter((item) => item.href !== '/usuarios' || role === 'owner').map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3 rounded-lg whitespace-nowrap text-sm md:text-base transition-colors ${
                    isActive
                      ? 'bg-accent-primary/10 text-accent-primary-strong font-medium'
                      : 'text-text hover:bg-gray-50'
                  }`}
                >
                  {icons[item.icon as keyof typeof icons]}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-2 md:p-4 border-t border-gray-100">
            <p className="px-3 md:px-4 pb-1 text-xs text-text truncate">{userName}</p>
            <Link href="/conta" className="block px-3 md:px-4 py-2 rounded-lg text-sm text-text hover:bg-gray-50">
              Minha conta
            </Link>
          </div>

          <form action={sair} className="p-2 md:p-4 pt-0 md:pt-0">
            <button
              type="submit"
              className="w-full text-left px-3 md:px-4 py-2.5 md:py-3 rounded-lg text-sm md:text-base text-text hover:bg-gray-50"
            >
              Sair
            </button>
          </form>
        </aside>

        <main id="conteudo" tabIndex={-1} className="flex-1 min-w-0 md:overflow-auto">
          <div className="p-4 sm:p-6 md:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
