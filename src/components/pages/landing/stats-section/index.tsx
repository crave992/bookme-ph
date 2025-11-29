import { StatCard } from '@/components/pages/landing/stats-section/stat-card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

const stats = [
  { value: '10K+', label: 'Happy Customers', color: 'text-blue-600' },
  { value: '5K+', label: 'Service Providers', color: 'text-green-600' },
  { value: '50K+', label: 'Services Booked', color: 'text-purple-600' },
  { value: '4.9', label: 'Average Rating', color: 'text-orange-600' },
];

export const StatsSection = () => {
  return (
    <Section>
      <Container>
        <div className='grid grid-cols-1 gap-8 text-center md:grid-cols-4'>
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </Container>
    </Section>
  );
};
