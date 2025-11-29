import { Calendar, Heart, Search } from 'lucide-react';

import { SectionHeader } from '@/components/common/section-header';
import { StepCard } from '@/components/pages/landing/how-it-works-section/step-card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

const steps = [
  {
    icon: Search,
    title: '1. Search & Browse',
    description:
      'Find the perfect service provider based on your needs, location, and availability.',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    icon: Calendar,
    title: '2. Book & Schedule',
    description:
      'Choose your preferred time slot and book your service with secure payment.',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  {
    icon: Heart,
    title: '3. Enjoy & Review',
    description:
      'Receive your service and leave a review to help others make informed decisions.',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
  },
];

export const HowItWorksSection = () => {
  return (
    <Section>
      <Container>
        <SectionHeader
          title='How It Works'
          subtitle='Get started in just a few simple steps'
        />
        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          {steps.map((step, index) => (
            <StepCard key={index} {...step} />
          ))}
        </div>
      </Container>
    </Section>
  );
};
