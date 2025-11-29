import { CheckCircle, Clock, Shield } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';

import { SearchBarWrapper } from './search-bar-wrapper';

export const HeroSection = () => {
  return (
    <Section background='blue' className='pt-8 pb-16'>
      <Container>
        <div className='mb-12 text-center'>
          <h1 className='mb-6 text-4xl font-bold text-gray-900 md:text-6xl'>
            Find the Perfect
            <span className='text-blue-600'> Service Provider</span>
          </h1>
          <p className='mx-auto mb-8 max-w-3xl text-xl text-gray-600'>
            Connect with trusted professionals for all your service needs. From
            babysitting to home cleaning, we&apos;ve got you covered.
          </p>

          <div className='mx-auto mb-8 max-w-4xl'>
            <SearchBarWrapper />
          </div>

          <div className='flex flex-wrap justify-center gap-4 text-sm text-gray-600'>
            <div className='flex items-center'>
              <CheckCircle className='mr-2 h-4 w-4 text-green-500' />
              Verified Professionals
            </div>
            <div className='flex items-center'>
              <Shield className='mr-2 h-4 w-4 text-blue-500' />
              Secure Payments
            </div>
            <div className='flex items-center'>
              <Clock className='mr-2 h-4 w-4 text-purple-500' />
              24/7 Support
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};
