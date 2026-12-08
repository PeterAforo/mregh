'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FolderOpen, Wrench, BookOpen, Star, MessageSquare, TrendingUp, Eye, ArrowRight } from 'lucide-react';
import { getProjects, getServices, getBlogPosts, getTestimonials, getContactMessages } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Stats { projects: number; services: number; blog: number; testimonials: number; messages: number; }

const cards = [
  { label: 'Projects', key: 'projects', href: '/admin/projects', icon: FolderOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Services', key: 'services', href: '/admin/services', icon: Wrench, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Blog Posts', key: 'blog', href: '/admin/blog', icon: BookOpen, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { label: 'Testimonials', key: 'testimonials', href: '/admin/testimonials', icon: Star, color: 'text-orange-600', bg: 'bg-orange-50' },
  { label: 'Messages', key: 'messages', href: '/admin/messages', icon: MessageSquare, color: 'text-brand-red', bg: 'bg-red-50' },
];

const quickLinks = [
  { label: 'Add New Project', href: '/admin/projects/new' },
  { label: 'Add Blog Post', href: '/admin/blog/new' },
  { label: 'Add Testimonial', href: '/admin/testimonials/new' },
  { label: 'Update Hero Slides', href: '/admin/hero' },
  { label: 'Manage Settings', href: '/admin/settings' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ projects: 0, services: 0, blog: 0, testimonials: 0, messages: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [p, s, b, te, m] = await Promise.all([
          getProjects(), getServices(), getBlogPosts(), getTestimonials(), getContactMessages(),
        ]);
        setStats({
          projects: p.length, services: s.length,
          blog: b.length, testimonials: te.length, messages: m.length,
        });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black font-display text-charcoal mb-1">Dashboard</h2>
        <p className="text-slate-500 text-sm">Welcome back. Here's an overview of your content.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.key} href={card.href} className="group">
              <Card className="bg-white border-slate-200 hover:border-brand-red/30 hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 ${card.bg} rounded-lg flex items-center justify-center`}>
                      <Icon size={20} className={card.color} />
                    </div>
                    <ArrowRight size={16} className="text-slate-400 group-hover:text-brand-red transition-colors" />
                  </div>
                  <div className="text-3xl font-black font-display text-charcoal mb-1">
                    {loading ? <span className="text-slate-300">—</span> : stats[card.key as keyof Stats]}
                  </div>
                  <div className="text-slate-500 text-sm">{card.label}</div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <h3 className="text-charcoal font-bold mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-red" /> Quick Actions
            </h3>
            <div className="space-y-2">
              {quickLinks.map((link) => (
                <Button key={link.href} asChild variant="ghost" className="w-full justify-between text-slate-600 hover:text-brand-red hover:bg-slate-50">
                  <Link href={link.href}>
                    {link.label} <ArrowRight size={14} />
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardContent className="p-6">
            <h3 className="text-charcoal font-bold mb-4 flex items-center gap-2">
              <Eye size={18} className="text-brand-red" /> View Website Pages
            </h3>
            <div className="space-y-2">
              {[
                { label: 'Homepage', href: '/' },
                { label: 'About Page', href: '/about' },
                { label: 'Services Page', href: '/services' },
                { label: 'Projects Page', href: '/projects' },
                { label: 'Blog Page', href: '/blog' },
                { label: 'Contact Page', href: '/contact' },
              ].map((link) => (
                <Button key={link.href} asChild variant="ghost" className="w-full justify-between text-slate-600 hover:text-brand-red hover:bg-slate-50">
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} <Eye size={14} />
                  </a>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
