import { Menu, X } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface MobileMenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const MobileMenuButton = ({
  isOpen,
  onToggle,
}: MobileMenuButtonProps) => {
  return (
    <div className='md:hidden'>
      <Button
        variant='ghost'
        size='sm'
        onClick={onToggle}
        aria-label='Toggle mobile menu'
      >
        {isOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
      </Button>
    </div>
  );
};
