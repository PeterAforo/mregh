'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { resolveImageUrl, formatDate } from '@/lib/imageUrl';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const FALLBACK_POSTS = [
  { title: 'The Future of Sustainable Construction in Ghana', excerpt: 'Exploring how green building practices are reshaping Ghana\'s construction landscape and driving economic growth.', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', date: 'Mar 15, 2024', author: 'MRE Team', category: 'Sustainability', slug: 'sustainable-construction-ghana' },
  { title: '5 Architectural Trends Transforming Accra\'s Skyline', excerpt: 'From smart buildings to mixed-use developments, discover the architectural innovations changing Accra\'s urban fabric.', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', date: 'Feb 28, 2024', author: 'MRE Team', category: 'Architecture', slug: 'architectural-trends-accra' },
  { title: 'Interior Design Tips for Tropical Homes in Ghana', excerpt: 'Expert advice on creating beautiful, functional interiors that work with Ghana\'s tropical climate and vibrant culture.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', date: 'Feb 10, 2024', author: 'MRE Team', category: 'Interior Design', slug: 'interior-design-tips-ghana' },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export default function BlogSection() {
  const [posts, setPosts] = useState<typeof FALLBACK_POSTS>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/blog?published=true`)
      .then(r => r.ok ? r.json() : [])
      .then((data: any[]) => {
        if (data && data.length > 0) {
          const mapped = data.slice(0, 3).map(p => ({
            title: p.title,
            excerpt: p.excerpt || '',
            image: resolveImageUrl(p.coverImage, FALLBACK_POSTS[0].image),
            date: formatDate(p.publishedAt || p.createdAt),
            author: 'MRE Team',
            category: p.category || 'News',
            slug: p.slug,
          }));
          setPosts(mapped);
        } else {
          setPosts(FALLBACK_POSTS);
        }
      })
      .catch(() => { setPosts(FALLBACK_POSTS); })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-12 bg-brand-red" />
              <span className="text-brand-red text-sm font-semibold uppercase tracking-widest">Latest News</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black font-display text-charcoal">
              Insights & <span className="text-gradient">Articles</span>
            </h2>
          </div>
          <Button asChild variant="outline" className="btn-outline flex-shrink-0">
            <Link href="/blog">View All Posts <ArrowRight size={16} /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="animate-pulse bg-white border-slate-200 overflow-hidden flex flex-col">
                  <div className="h-52 bg-slate-200" />
                  <CardContent className="p-6 flex flex-col flex-1 space-y-3">
                    <div className="h-3 bg-slate-200 rounded w-2/3" />
                    <div className="h-5 bg-slate-200 rounded w-full" />
                    <div className="h-5 bg-slate-200 rounded w-4/5" />
                    <div className="space-y-2 pt-1">
                      <div className="h-3 bg-slate-200 rounded w-full" />
                      <div className="h-3 bg-slate-200 rounded w-11/12" />
                    </div>
                  </CardContent>
                </Card>
              ))
            : posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group h-full">
                <Card className="h-full bg-white border-slate-200 hover:border-brand-red/30 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-brand-red hover:bg-brand-red text-white">{post.category}</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                      <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                    </div>
                    <h3 className="text-charcoal font-bold text-lg font-display mb-3 group-hover:text-brand-red transition-colors duration-300 leading-snug">{post.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="flex items-center gap-2 text-brand-red text-sm font-semibold mt-4 group-hover:translate-x-1 transition-transform duration-300">
                      Read More <ArrowRight size={14} />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
