// app/page.tsx
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import WhyChooseUs from '@/components/WhyChooseUs';

export const dynamic = 'force-static'; // ✅ Static Site Generation for best CWV

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyChooseUs />
    </>
  );
}
