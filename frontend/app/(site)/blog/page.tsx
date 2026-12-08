import type { Metadata } from 'next';
import { resolveImageUrl, formatDate } from '@/lib/imageUrl';
import PageHero from '@/components/site/page/PageHero';
import BlogPostsGrid from '@/components/site/BlogPostsGrid';

export const metadata: Metadata = {
  title: 'Blog & News',
  description: 'Read the latest insights, news, and articles from MRE Construction on architecture, construction trends, interior design, and Ghana real estate.',
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getBlogPosts() {
  try {
    const res = await fetch(`${API_BASE}/blog?published=true`, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || !data.length) return null;
    return data.map((p: any) => ({
      title: p.title,
      excerpt: p.excerpt || '',
      image: resolveImageUrl(p.coverImage, 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80'),
      date: formatDate(p.publishedAt || p.createdAt),
      author: 'MRE Team',
      category: p.category || 'News',
      slug: p.slug,
      readTime: '5 min read',
    }));
  } catch { return null; }
}

const STATIC_POSTS = [
  { title: 'The Future of Sustainable Construction in Ghana', excerpt: 'Exploring how green building practices are reshaping Ghana\'s construction landscape and driving economic growth while protecting the environment.', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80', date: 'March 15, 2024', author: 'Ama Owusu', category: 'Sustainability', slug: 'sustainable-construction-ghana', readTime: '5 min read' },
  { title: '5 Architectural Trends Transforming Accra\'s Skyline', excerpt: 'From smart buildings to mixed-use developments, discover the key architectural innovations changing Accra\'s urban fabric and setting new standards.', image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80', date: 'February 28, 2024', author: 'Kofi McAforo', category: 'Architecture', slug: 'architectural-trends-accra', readTime: '7 min read' },
  { title: 'Interior Design Tips for Tropical Homes in Ghana', excerpt: 'Expert advice on creating beautiful, functional interiors that work with Ghana\'s tropical climate and embrace the country\'s rich cultural heritage.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', date: 'February 10, 2024', author: 'Akosua Boateng', category: 'Interior Design', slug: 'interior-design-tips-ghana', readTime: '6 min read' },
  { title: 'Understanding Ghana\'s Real Estate Market in 2024', excerpt: 'A comprehensive analysis of Ghana\'s property market, investment opportunities, and what to expect in the coming year for buyers and investors.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', date: 'January 22, 2024', author: 'Kweku Mensah', category: 'Real Estate', slug: 'ghana-real-estate-market-2024', readTime: '8 min read' },
  { title: 'How to Choose the Right Construction Company in Ghana', excerpt: 'Key factors to consider when selecting a construction partner — from certifications and portfolio to communication and project management processes.', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80', date: 'January 8, 2024', author: 'Kofi McAforo', category: 'Construction', slug: 'choosing-construction-company-ghana', readTime: '5 min read' },
  { title: 'Modern Civil Engineering Solutions for Ghana\'s Infrastructure', excerpt: 'An overview of innovative civil engineering approaches being deployed across Ghana\'s road, bridge, and water infrastructure projects.', image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80', date: 'December 18, 2023', author: 'Kweku Mensah', category: 'Civil Engineering', slug: 'civil-engineering-ghana-infrastructure', readTime: '6 min read' },
];

export default async function BlogPage() {
  const apiPosts = await getBlogPosts();
  const posts = apiPosts || STATIC_POSTS;
  return (
    <>
      <PageHero
        eyebrow="Insights"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        lines={['Insights from', 'the *site*']}
        intro="Ideas, guides and news on architecture, construction, interiors and real estate in Ghana, from the MRE team."
      />
      <section className="bg-[#FAF8F5] pb-28 pt-4 lg:pb-36">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <BlogPostsGrid posts={posts} />
        </div>
      </section>
    </>
  );
}
