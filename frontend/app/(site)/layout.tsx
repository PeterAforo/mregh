import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Cursor from '@/components/motion/Cursor';
import ScrollProgress from '@/components/motion/ScrollProgress';
import MotionProvider from '@/components/motion/MotionProvider';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </MotionProvider>
  );
}
