'use client';

import { useAuth } from '@/context/AuthContext';
import { Menu, Bell } from 'lucide-react';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-background/50 backdrop-blur-md border-b border-border sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="flex items-center md:hidden">
        <button className="text-muted-foreground hover:text-foreground">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div className="hidden md:block">
        <h2 className="text-sm font-medium text-muted-foreground">
          Welcome back, <span className="text-foreground">{user?.name || 'Developer'}</span>
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-primary-500 rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm">
          {user?.name?.charAt(0) || 'U'}
        </div>
      </div>
    </header>
  );
}
