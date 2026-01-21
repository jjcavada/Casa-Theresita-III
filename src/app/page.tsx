import type { Metadata } from 'next';
import HomepageInteractive from './homepage/components/HomepageInteractive';

export const metadata: Metadata = {
    title: 'Casa Theresita III - Premium Assisted Living in Tucson, AZ',
    description: 'Experience family-sized care in a home-like setting at Casa Theresita III. Our boutique assisted living facility in Tucson provides personalized attention for up to 10 residents with dignity, joy, and genuine human connection.',
};

export default function Home() {
    return <HomepageInteractive />;
}
