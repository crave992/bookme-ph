'use client';

import { useState } from 'react';

import Image from 'next/image';

import { DollarSign, Loader2, MapPin, Star } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { useCreateBooking } from '@/hooks/use-booking-mutations';
import { ServiceProvider } from '@/lib/types';

interface ServiceProviderCardProps {
  serviceProvider: ServiceProvider;
  onBook?: (serviceProvider: ServiceProvider) => void;
}

export const ServiceProviderCard = ({
  serviceProvider,
  onBook,
}: ServiceProviderCardProps) => {
  const [isBooking, setIsBooking] = useState(false);
  const [imageError, setImageError] = useState(false);
  const createBookingMutation = useCreateBooking();

  const handleBookClick = async () => {
    if (onBook) {
      onBook(serviceProvider);
      return;
    }

    // Default booking behavior
    setIsBooking(true);
    try {
      await createBookingMutation.mutateAsync({
        serviceProviderId: serviceProvider.id,
        date: new Date().toISOString().split('T')[0],
        startTime: '09:00',
        endTime: '17:00',
        duration: 8,
        totalPrice: serviceProvider.hourlyRate * 8,
        status: 'pending',
        notes: 'Booked via service provider card',
      });

      // Show success message or redirect
      alert('Booking request submitted successfully!');
    } catch (error) {
      console.error('Booking failed:', error);
      alert('Failed to submit booking request. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <Card className='overflow-hidden transition-shadow duration-200 hover:shadow-lg'>
      <div className='relative h-48 w-full'>
        {imageError || !serviceProvider.images[0] ? (
          <div className='flex h-full w-full items-center justify-center bg-gray-200'>
            <div className='text-center text-gray-500'>
              <div className='mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-gray-300'>
                <span className='text-2xl'>📷</span>
              </div>
              <p className='text-sm'>Service Image</p>
            </div>
          </div>
        ) : (
          <Image
            src={serviceProvider.images[0]}
            alt={serviceProvider.title}
            fill
            className='object-cover'
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            onError={() => setImageError(true)}
          />
        )}
        {serviceProvider.isVerified && (
          <Badge variant='success' className='absolute top-3 right-3'>
            Verified
          </Badge>
        )}
      </div>

      <CardHeader>
        <div className='flex items-start justify-between'>
          <div className='flex-1'>
            <h3 className='mb-1 text-lg font-semibold text-gray-900'>
              {serviceProvider.title}
            </h3>
            <p className='mb-2 text-sm text-gray-600'>
              {serviceProvider.serviceType.name}
            </p>
          </div>
          <div className='flex items-center space-x-1'>
            <Star className='h-4 w-4 fill-yellow-400 text-yellow-400' />
            <span className='text-sm font-medium text-gray-900'>
              {serviceProvider.rating}
            </span>
            <span className='text-sm text-gray-500'>
              ({serviceProvider.reviewCount})
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <p className='mb-4 line-clamp-2 text-sm text-gray-600'>
          {serviceProvider.description}
        </p>

        <div className='mb-4 space-y-2'>
          <div className='flex items-center text-sm text-gray-600'>
            <MapPin className='mr-2 h-4 w-4 text-gray-400' />
            <span>
              {serviceProvider.location.city}, {serviceProvider.location.state}
            </span>
          </div>

          <div className='flex items-center text-sm text-gray-600'>
            <DollarSign className='mr-2 h-4 w-4 text-gray-400' />
            <span>${serviceProvider.hourlyRate}/hour</span>
          </div>
        </div>

        <Button
          onClick={() => void handleBookClick()}
          className='w-full'
          size='sm'
          disabled={isBooking || createBookingMutation.isPending}
        >
          {isBooking || createBookingMutation.isPending ? (
            <>
              <Loader2 className='mr-2 h-4 w-4 animate-spin' />
              Booking...
            </>
          ) : (
            'Book Now'
          )}
        </Button>
      </CardContent>
    </Card>
  );
};
