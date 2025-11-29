'use client';

import { useCallback, useState } from 'react';

import { Calendar, Loader2, MapPin, Search } from 'lucide-react';

import { ServiceProviderList } from '@/components/service-provider-list';
import { Button } from '@/components/ui/button';
import { ServiceProviderCardSkeleton } from '@/components/ui/loading';
import { useSearchServiceProviders } from '@/hooks/use-service-data';
import { SharedInput } from '@/shared';

interface SearchBarProps {
  onSearch?: (filters: {
    service?: string;
    location?: string;
    date?: string;
  }) => void;
  showResults?: boolean;
}

export const SearchBar = ({
  onSearch,
  showResults = false,
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const {
    data: searchResults = [],
    isLoading: isSearching,
    error: searchError,
  } = useSearchServiceProviders(searchQuery, {
    location: location || undefined,
  });

  const handleSearch = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const filters = {
        service: formData.get('service') as string,
        location: formData.get('location') as string,
        date: formData.get('date') as string,
      };

      setSearchQuery(filters.service || '');
      setLocation(filters.location || '');

      onSearch?.(filters);
    },
    [onSearch]
  );

  return (
    <div className='rounded-xl bg-white p-6 shadow-lg'>
      <form onSubmit={handleSearch} className='space-y-4'>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-4'>
          <div className='md:col-span-2'>
            <SharedInput
              name='service'
              placeholder='What service do you need?'
              label='Service'
              icon={Search}
              iconPosition='left'
            />
          </div>

          <div>
            <SharedInput
              name='location'
              placeholder='Where?'
              label='Location'
              icon={MapPin}
              iconPosition='left'
            />
          </div>

          <div>
            <SharedInput
              name='date'
              type='date'
              label='When?'
              icon={Calendar}
              iconPosition='left'
            />
          </div>
        </div>

        <div className='flex justify-center'>
          <Button
            type='submit'
            size='lg'
            className='px-8'
            disabled={isSearching}
          >
            {isSearching ? (
              <Loader2 className='mr-2 h-4 w-4 animate-spin' />
            ) : (
              <Search className='mr-2 h-4 w-4' />
            )}
            {isSearching ? 'Searching...' : 'Find Services'}
          </Button>
        </div>
      </form>

      {showResults && searchQuery && (
        <div className='mt-8'>
          <h3 className='mb-4 text-lg font-semibold text-gray-900'>
            Search Results ({searchResults.length} found)
          </h3>

          {searchError ? (
            <div className='py-8 text-center'>
              <p className='text-red-600'>
                Failed to search services. Please try again.
              </p>
            </div>
          ) : isSearching ? (
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
              {Array.from({ length: 6 }).map((_, index) => (
                <ServiceProviderCardSkeleton key={index} />
              ))}
            </div>
          ) : searchResults.length > 0 ? (
            <ServiceProviderList serviceProviders={searchResults} />
          ) : (
            <div className='py-8 text-center'>
              <p className='text-gray-600'>
                No services found matching your search criteria.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
