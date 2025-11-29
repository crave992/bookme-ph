import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

export const CtaSection = () => {
  return (
    <Section background='gray'>
      <Container>
        <div className='text-center'>
          <h2 className='mb-4 text-3xl font-bold text-gray-900'>
            Ready to Get Started?
          </h2>
          <p className='mb-8 text-lg text-gray-600'>
            Join thousands of customers who trust BookMe.Ph for their service
            needs
          </p>
          <div className='flex flex-col justify-center gap-4 sm:flex-row'>
            <Button size='lg' className='px-8'>
              Find Services Now
            </Button>
            <Button size='lg' variant='outline' className='px-8'>
              Become a Provider
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};
