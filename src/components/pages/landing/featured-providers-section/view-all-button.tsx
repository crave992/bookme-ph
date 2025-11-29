import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const ViewAllButton = () => {
  return (
    <div className='mt-8 text-center'>
      <Button size='lg' variant='outline'>
        View All Providers
        <ArrowRight className='ml-2 h-4 w-4' />
      </Button>
    </div>
  );
};
