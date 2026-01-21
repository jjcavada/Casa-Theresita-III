import AppImage from '@/components/ui/AppImage';

interface OurStorySectionProps {
  className?: string;
}

const OurStorySection = ({ className = '' }: OurStorySectionProps) => {
  return (
    <section className={`py-20 bg-background ${className}`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground">
              A Home Born from Love
            </h2>
            <div className="space-y-4 font-body text-lg text-foreground/80 leading-relaxed">
              <p>
                Casa Theresita III began with a simple yet profound belief: that aging should be celebrated, not compromised. Founded in 2014 by the Martinez family, our facility emerged from a deeply personal experience—caring for beloved grandparents who deserved more than what traditional care facilities could offer.
              </p>
              <p>
                What started as a vision to create a true home environment has blossomed into Tucson's most trusted boutique assisted living community. With only 10 residents, we've intentionally remained small, ensuring that every individual receives the personalized attention, dignity, and genuine connection they deserve.
              </p>
              <p>
                Today, Casa Theresita III stands as a testament to what senior care can be when it's rooted in family values, professional excellence, and unwavering commitment to quality of life. We're not just a care facility—we're a chosen family where every day brings joy, purpose, and the comfort of truly being home.
              </p>
            </div>
          </div>
          
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-organic">
            <AppImage
              src="https://images.pexels.com/photos/7551662/pexels-photo-7551662.jpeg?w=800&q=80"
              alt="Elderly woman with white hair smiling warmly while sitting in comfortable armchair with caregiver standing beside her in bright, homey living room"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;