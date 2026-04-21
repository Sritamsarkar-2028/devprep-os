'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Code, Briefcase, BookOpen, Settings, LogOut, BrainCircuit } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'DSA Tracker', href: '/dashboard/dsa', icon: Code },
  { name: 'Job Hunt', href: '/dashboard/jobs', icon: Briefcase },
  { name: 'Knowledge Base', href: '/dashboard/notes', icon: BookOpen },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-secondary border-r border-border h-screen sticky top-0 flex flex-col hidden md:flex">
      <div className="p-6 flex items-center gap-2 mb-6">
        <BrainCircuit className="w-8 h-8 text-primary-500" />
        <span className="text-xl font-bold tracking-tight text-foreground">DevPrep OS</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary-500/10 text-primary-400 font-medium'
                  : 'text-muted-foreground hover:bg-background hover:text-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto space-y-2">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-red-500/10 hover:text-red-400 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
