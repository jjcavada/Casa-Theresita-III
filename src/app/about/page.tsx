import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import OurStorySection from './components/OurStorySection';
import PhilosophySection from './components/PhilosophySection';
import TimelineSection from './components/TimelineSection';
import StaffSection from './components/StaffSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';

export const metadata: Metadata = {
  title: 'About Us - Casa Theresita III',
  description: 'Discover the story behind Casa Theresita III, our family-centered care philosophy, dedicated staff, and commitment to redefining assisted living in Tucson with intimate, personalized attention for up to 10 residents.',
  keywords: ['about Casa Theresita III', 'assisted living staff Tucson', 'senior care philosophy', 'family-centered care Arizona', 'Pima County care home'],
  openGraph: {
    title: 'About Us - Casa Theresita III',
    description: 'Discover our family-centered care philosophy and dedicated staff. Redefining assisted living in Tucson with intimate, personalized attention for up to 10 residents.',
    url: 'https://casatheresita.com/about',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'About Casa Theresita III - Our Story and Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us - Casa Theresita III',
    description: 'Discover our family-centered care philosophy and dedicated staff in Tucson, AZ.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://casatheresita.com/about',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <HeroSection />
        <OurStorySection />
        <PhilosophySection />
        <TimelineSection />
        <StaffSection />
        <CTASection />
        <FooterSection />
      </div>
    </main>
  );
}
