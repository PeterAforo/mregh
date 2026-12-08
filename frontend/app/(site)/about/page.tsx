import type { Metadata } from 'next';
import PageHero from '@/components/site/page/PageHero';
import StatsBand from '@/components/site/page/StatsBand';
import TeamGrid from '@/components/site/page/TeamGrid';
import WhoWeAre from '@/components/site/home/WhoWeAre';
import { WhyMre } from '@/components/site/home/NewSections';
import { ProcessSection, TestimonialsSection } from '@/components/site/home/MoreSections';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    "MRE Construction: architects, engineers, interior designers and project managers building across Ghana since 2009. 150+ projects, 15+ years of experience.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        lines={['Building creative', '*communities*', 'since 2009']}
        intro="From our base in Accra, MRE Construction designs, builds and finishes homes, workplaces and infrastructure across Ghana, with one accountable team from first sketch to final handover."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=2000&q=80"
        imageAlt="MRE Construction site"
      />
      <StatsBand />
      <WhoWeAre showTeam={false} />
      <TeamGrid />
      <WhyMre />
      <ProcessSection />
      <TestimonialsSection />
    </>
  );
}
