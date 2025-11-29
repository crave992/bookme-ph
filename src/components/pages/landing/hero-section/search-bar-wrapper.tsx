'use client';

import { useCallback } from 'react';

import { SearchBar } from '@/components/search-bar';

export const SearchBarWrapper = () => {
  const handleSearch = useCallback(
    (filters: { service?: string; location?: string; date?: string }) => {
      console.log('Search filters:', filters);
      // TODO: Implement search functionality or navigate to search results
    },
    []
  );

  return <SearchBar onSearch={handleSearch} />;
};
