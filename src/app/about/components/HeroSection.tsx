import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative h-[500px] lg:h-[600px] overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        <AppImage
          src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=1920&q=80"
          alt="Warm and inviting living room at Casa Theresita III with comfortable seating, natural lighting, and homey decor creating a welcoming atmosphere"
          className="w-full h-full object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-blue-gray/90 via-deep-blue-gray/70 to-transparent"></div>
      </div>
      
      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="font-heading text-5xl lg:text-6xl font-semibold mb-6 leading-tight">
            Our Story: Where Family Meets Care
          </h1>
          <p className="font-body text-xl lg:text-2xl font-light leading-relaxed opacity-95">
            For over a decade, Casa Theresita III has been redefining assisted living in Tucson—transforming the concept of senior care from institutional to intimate, from routine to remarkable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;