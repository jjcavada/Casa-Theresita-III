import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import CoreServicesGrid from './components/CoreServicesGrid';
import ComparisonMatrix from './components/ComparisonMatrix';
import CareAssessment from './components/CareAssessment';
import CostCalculator from './components/CostCalculator';
import CTASection from './components/CTASection';

export const metadata: Metadata = {
  title: 'Care Services - Casa Theresita III',
  description: 'Comprehensive assisted living services with personalized care plans, 24/7 supervision, home-cooked meals, and family-like atmosphere. Discover our intimate 10-resident care approach in Tucson, Arizona.',
  keywords: ['assisted living services Tucson', 'senior care services Arizona', '24/7 elderly care', 'personalized care plans', 'medication management Tucson AZ', 'Pima County care'],
  openGraph: {
    title: 'Care Services - Casa Theresita III',
    description: 'Comprehensive assisted living services with personalized care plans, 24/7 supervision, and home-cooked meals in our intimate 10-resident facility.',
    url: 'https://casatheresita.com/services',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Casa Theresita III Care Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Care Services - Casa Theresita III',
    description: 'Comprehensive assisted living services with personalized care plans and 24/7 supervision in Tucson, AZ.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://casatheresita.com/services',
  },
};

// Service Schema for rich results
const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Assisted Living Services',
  provider: {
    '@type': 'AssistedLivingFacility',
    name: 'Casa Theresita III',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5209 South 11th Avenue',
      addressLocality: 'Tucson',
      addressRegion: 'AZ',
      postalCode: '85706',
    },
  },
  serviceType: 'Assisted Living',
  areaServed: {
    '@type': 'City',
    name: 'Tucson',
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: 'Pima County, Arizona',
    },
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Care Services',
    itemListElement: [
      {
        '@type': 'OfferCatalog',
        name: 'Daily Living Assistance',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bathing Assistance' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dressing Assistance' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Grooming Assistance' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobility Assistance' } },
        ],
      },
      {
        '@type': 'OfferCatalog',
        name: 'Health Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Medication Management' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '24/7 Supervision' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Health Monitoring' } },
        ],
      },
      {
        '@type': 'OfferCatalog',
        name: 'Lifestyle Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Home-Cooked Meals' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Activities Program' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Transportation' } },
        ],
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <Header />
      <main className="pt-20">
        <HeroSection />
        <CoreServicesGrid />
        <ComparisonMatrix />
        <CareAssessment />
        <CostCalculator />
        <CTASection />
      </main>
    </div>
  );
}
