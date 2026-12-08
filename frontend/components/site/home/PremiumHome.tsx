'use client';
import HeroSection from './HeroSection';
import { ServicesImageGrid } from './AboutAndServices';
import WhoWeAre from './WhoWeAre';
import { ScrollExpandImage, SectorsShowcase, WhyMre } from './NewSections';
import ProjectsShowcase from './ProjectsShowcase';
import { BlogSection, ProcessSection, TestimonialsSection } from './MoreSections';

export default function PremiumHome() {
  return (
    <>
      <HeroSection />
      <ServicesImageGrid />
      <WhoWeAre />
      <ScrollExpandImage />
      <SectorsShowcase />
      <ProjectsShowcase />
      <WhyMre />
      <ProcessSection />
      <TestimonialsSection />
      <BlogSection />
      {/* the closing call to action + quick quote form live at the top of the footer */}
    </>
  );
}
