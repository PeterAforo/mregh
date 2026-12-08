'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard, FolderOpen, Wrench, BookOpen,
  Star, Image as ImageIcon, MessageSquare, Settings, LogOut,
  Menu, X, ChevronRight, ExternalLink, Users } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import ErrorBoundary from '@/components/admin/ErrorBoundary';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/projects', icon: FolderOpen, label: 'Projects' },
  { href: '/admin/services', icon: Wrench, label: 'Services' },
  { href: '/admin/blog', icon: BookOpen, label: 'Blog' },
  { href: '/admin/testimonials', icon: Star, label: 'Testimonials' },
  { href: '/admin/team', icon: Users, label: 'Team' },
  { href: '/admin/hero', icon: ImageIcon, label: '360° Hero Scenes' },
  { href: '/admin/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/admin/media', icon: ImageIcon, label: 'Media' },
  { href: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (pathname === '/admin/login') return;
    const token = localStorage.getItem('mre_token');
    if (!token) { router.push('/admin/login'); return; }
    const u = localStorage.getItem('mre_user');
    if (u) setUser(JSON.parse(u));
  }, [pathname, router]);

  if (pathname === '/admin/login') return <>{children}</>;

  const handleLogout = () => {
    localStorage.removeItem('mre_token');
    localStorage.removeItem('mre_user');
    router.push('/admin/login');
  };

  const Nav = ({ onClick }: { onClick?: () => void }) => (
    <nav className="flex-1 py-4 overflow-y-auto">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClick}
            className={`flex items-center gap-3 px-6 py-3 text-sm transition-all duration-200 ${
              isActive
                ? 'text-brand-red bg-brand-red/10 border-r-2 border-brand-red font-semibold'
                : 'text-slate-600 hover:text-brand-red hover:bg-slate-50'
            }`}
          >
            <Icon size={18} />
            {item.label}
            {isActive && <ChevronRight size={14} className="ml-auto text-brand-red" />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex-col">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 flex-shrink-0">
              <Image src="/logo/logo.png" alt="MRE" fill sizes="40px" className="object-contain" />
            </div>
            <div>
              <div className="text-charcoal font-bold text-sm font-display">MRE Admin</div>
              <div className="text-slate-500 text-xs">CMS Dashboard</div>
            </div>
          </div>
        </div>

        <Nav />

        <div className="p-4 border-t border-slate-200">
          <a href="/" target="_blank" className="flex items-center gap-2 text-slate-500 hover:text-brand-red text-xs mb-3 transition-colors">
            <ExternalLink size={14} /> View Website
          </a>
          {user && (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-brand-red flex items-center justify-center text-white text-xs font-bold rounded-full">
                {user.name?.charAt(0) || 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-charcoal text-xs font-medium truncate">{user.name}</div>
                <div className="text-slate-500 text-xs truncate">{user.email}</div>
              </div>
            </div>
          )}
          <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-brand-red text-xs transition-colors w-full">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <Button
        variant="outline"
        size="icon"
        className="lg:hidden fixed top-4 left-4 z-50"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={20} />
      </Button>

      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side="left" className="w-64 p-0 bg-white border-r border-slate-200">
          <SheetTitle className="sr-only">Admin Menu</SheetTitle>
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image src="/logo/logo.png" alt="MRE" fill sizes="40px" className="object-contain" />
              </div>
              <div>
                <div className="text-charcoal font-bold text-sm font-display">MRE Admin</div>
                <div className="text-slate-500 text-xs">CMS Dashboard</div>
              </div>
            </div>
          </div>
          <Nav onClick={() => setSidebarOpen(false)} />
          <div className="p-4 border-t border-slate-200">
            <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-brand-red text-xs transition-colors w-full">
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex-1 lg:pl-64 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 h-16 flex items-center px-6">
          <div className="flex-1">
            <h1 className="text-charcoal font-semibold text-sm">
              {navItems.find(n => n.href === pathname || (n.href !== '/admin' && pathname.startsWith(n.href)))?.label || 'Dashboard'}
            </h1>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <ErrorBoundary>{children}</ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
