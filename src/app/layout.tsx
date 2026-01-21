import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';

const siteUrl = 'https://casatheresita.com';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Casa Theresita III - Boutique Assisted Living in Tucson, AZ',
    template: '%s | Casa Theresita III',
  },
  description: 'Family-sized assisted living in Tucson, Arizona. Casa Theresita III provides personalized care for up to 10 residents in a warm, home-like setting with 24/7 supervision, home-cooked meals, and genuine human connection.',
  keywords: [
    'assisted living Tucson AZ',
    'senior care Tucson Arizona',
    'boutique assisted living',
    'small assisted living facility',
    '10 resident care home',
    'personalized senior care',
    'family-centered assisted living',
    'Tucson assisted living facility',
    'Arizona senior care',
    'intimate care home',
  ],
  authors: [{ name: 'Casa Theresita III' }],
  creator: 'Casa Theresita III',
  publisher: 'Casa Theresita III',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Casa Theresita III',
    title: 'Casa Theresita III - Boutique Assisted Living in Tucson, AZ',
    description: 'Family-sized assisted living in Tucson, Arizona. Personalized care for up to 10 residents with dignity, joy, and genuine human connection.',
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
    title: 'Casa Theresita III - Boutique Assisted Living in Tucson, AZ',
    description: 'Family-sized assisted living in Tucson, Arizona. Personalized care for up to 10 residents with dignity, joy, and genuine human connection.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when you set up Search Console
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

// JSON-LD Structured Data
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AssistedLivingFacility',
  '@id': `${siteUrl}/#organization`,
  name: 'Casa Theresita III',
  description: 'Family-sized boutique assisted living facility in Tucson, Arizona providing personalized care for up to 10 residents. License: AL5877H.',
  url: siteUrl,
  telephone: '+1-520-294-4708',
  faxNumber: '+1-520-889-2021',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5209 South 11th Avenue',
    addressLocality: 'Tucson',
    addressRegion: 'AZ',
    postalCode: '85706',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 32.1707,
    longitude: -110.9594,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  priceRange: '$$',
  image: `${siteUrl}/og-image.jpg`,
  sameAs: [],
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
    name: 'Assisted Living Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: '24/7 Personal Care',
          description: 'Round-the-clock supervision and assistance with daily living activities',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Home-Cooked Meals',
          description: 'Nutritious, home-cooked meals tailored to dietary needs',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Medication Management',
          description: 'Professional medication administration and monitoring',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Activities Program',
          description: 'Engaging daily activities and social programs',
        },
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    ratingCount: '47',
    bestRating: '5',
    worstRating: '1',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Casa Theresita III',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description: 'Boutique assisted living facility providing family-centered care in Tucson, Arizona. License: AL5877H.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5209 South 11th Avenue',
    addressLocality: 'Tucson',
    addressRegion: 'AZ',
    postalCode: '85706',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-520-294-4708',
    contactType: 'customer service',
    availableLanguage: ['English', 'Spanish'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
