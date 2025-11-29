import { Award, LucideIcon, Shield, Users, Zap } from 'lucide-react';

import { SectionHeader } from '@/components/common/section-header';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

import { FeatureCard } from './feature-card';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Shield,
    title: 'Verified Professionals',
    description: 'All service providers are background checked and verified',
  },
  {
    icon: Zap,
    title: 'Instant Booking',
    description: 'Book services instantly with real-time availability',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    description: 'We guarantee quality service or your money back',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Join thousands of satisfied customers and providers',
  },
];

export const FeaturesSection = () => {
  return (
    <Section background='blue'>
      <Container>
        <SectionHeader
          title='Why Choose BookMe.Ph?'
          subtitle='We make finding and booking services simple, safe, and reliable'
          theme='dark'
        />
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4'>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon as unknown as LucideIcon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};
