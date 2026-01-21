import StaffCard from './StaffCard';

interface StaffMember {
  name: string;
  role: string;
  credentials: string;
  image: string;
  alt: string;
  bio: string;
  philosophy: string;
}

interface StaffSectionProps {
  className?: string;
}

const StaffSection = ({ className = '' }: StaffSectionProps) => {
  const staffMembers: StaffMember[] = [
    {
      name: 'Maria Rodriguez',
      role: 'Director of Care',
      credentials: 'RN, BSN, 15+ years in senior care',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?w=600&q=80',
      alt: 'Professional Hispanic woman with dark hair in medical scrubs smiling warmly at camera in healthcare setting',
      bio: 'Maria brings over 15 years of nursing experience and a deep passion for senior care. Her leadership ensures every resident receives compassionate, professional attention tailored to their unique needs.',
      philosophy: 'Every resident deserves to be treated with the same love and respect I would give my own grandmother. Care is not just about medical needs—it\'s about preserving dignity, fostering joy, and creating a true sense of home.'
    },
    {
      name: 'James Chen',
      role: 'Lead Caregiver',
      credentials: 'CNA, Certified Dementia Care Specialist',
      image: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?w=600&q=80',
      alt: 'Asian male healthcare worker in blue scrubs with stethoscope smiling confidently in medical facility',
      bio: 'James specializes in dementia care and has a remarkable ability to connect with residents on a personal level. His patience, empathy, and expertise make him an invaluable member of our team.',
      philosophy: 'The key to great care is listening—truly listening—to what residents need, both spoken and unspoken. Building trust and understanding transforms care from a task into a meaningful relationship.'
    },
    {
      name: 'Sarah Thompson',
      role: 'Activities Coordinator',
      credentials: 'BA in Recreation Therapy, Certified Activities Director',
      image: 'https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg?w=600&q=80',
      alt: 'Young Caucasian woman with blonde hair in casual professional attire smiling brightly outdoors with natural lighting',
      bio: 'Sarah designs engaging activities that bring joy, purpose, and social connection to our residents\' daily lives. Her creativity and enthusiasm create an environment where every day offers something special.',
      philosophy: 'Aging doesn\'t mean giving up on fun, learning, or growth. My goal is to create moments of joy and connection that remind our residents that life is still full of possibilities and meaningful experiences.'
    },
    {
      name: 'Dr. Michael Foster',
      role: 'Medical Director',
      credentials: 'MD, Board Certified in Geriatric Medicine',
      image: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?w=600&q=80',
      alt: 'Middle-aged Caucasian male doctor in white coat with stethoscope looking professional and approachable in medical office',
      bio: 'Dr. Foster oversees all medical care at Casa Theresita III, ensuring our residents receive comprehensive, coordinated healthcare. His expertise in geriatric medicine provides families with peace of mind.',
      philosophy: 'Quality senior care requires a holistic approach that addresses physical health, emotional well-being, and quality of life. My role is to ensure medical excellence while supporting the warm, family-centered environment that makes Casa Theresita III special.'
    }
  ];

  return (
    <section className={`py-20 bg-card ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-heading text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Meet Our Dedicated Team
          </h2>
          <p className="font-body text-xl text-foreground/70 leading-relaxed">
            Our staff combines professional expertise with genuine compassion, creating a care environment where residents feel valued, safe, and truly at home.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staffMembers.map((staff, index) => (
            <StaffCard key={index} staff={staff} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffSection;