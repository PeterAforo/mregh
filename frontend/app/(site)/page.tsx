import PremiumHome from '@/components/site/home/PremiumHome';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "MRE Construction | Building Creative Communities",
  description: "Ghana's premier construction company delivering world-class architectural design, interior decoration, residential & commercial construction, civil engineering and project management.",
};

export default function HomePage() {
  return <PremiumHome />;
}
