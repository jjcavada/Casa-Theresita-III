import type { Metadata } from 'next';
import HomepageInteractive from './components/HomepageInteractive';

export const metadata: Metadata = {
  title: 'Casa Theresita III - Premium Assisted Living in Tucson, AZ',
  description: 'Experience family-sized care in a home-like setting at Casa Theresita III. Our boutique assisted living facility in Tucson provides personalized attention for up to 10 residents with dignity, joy, and genuine human connection.',
  keywords: ['assisted living Tucson AZ', 'senior care Tucson', 'boutique assisted living Arizona', '10 resident care home', 'personalized senior care Tucson', 'Pima County care home'],
  openGraph: {
    title: 'Casa Theresita III - Premium Assisted Living in Tucson, AZ',
    description: 'Experience family-sized care in a home-like setting. Boutique assisted living for up to 10 residents with personalized attention, dignity, and genuine human connection.',
    url: 'https://casatheresita.com/homepage',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Casa Theresita III - Boutique Assisted Living in Tucson, Arizona',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casa Theresita III - Premium Assisted Living in Tucson, AZ',
    description: 'Experience family-sized care in a home-like setting. Boutique assisted living for up to 10 residents.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://casatheresita.com/homepage',
  },
};

export default function Homepage() {
  return <HomepageInteractive />;
}
