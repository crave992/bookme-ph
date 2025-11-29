'use client';

import Link from 'next/link';
import { User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks';

interface MobileMenuProps {
  isOpen: boolean;
}

const navLinks = [
  { label: 'Find Services', href: '#' },
  { label: 'How it Works', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
];

export const MobileMenu = ({ isOpen }: MobileMenuProps) => {
  const { data: user, isLoading } = useAuth();

  if (!isOpen) return null;

  return (
    <div className='border-t bg-white md:hidden'>
      <nav className='space-y-2 py-4'>
        {navLinks.map((link, index) => (
          <a
            key={index}
            href={link.href}
            className='block px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 hover:text-blue-600'
          >
            {link.label}
          </a>
        ))}
        <div className='mt-4 space-y-2 border-t px-4 pt-4'>
          {isLoading ? (
            <div className='h-10 w-full animate-pulse rounded bg-gray-200' />
          ) : user ? (
            <Link href='/dashboard'>
              <Button variant='outline' size='sm' className='w-full'>
                <User className='mr-2 h-4 w-4' />
                {user.firstName}
              </Button>
            </Link>
          ) : (
            <>
              <Link href='/login'>
                <Button variant='outline' size='sm' className='w-full'>
                  <User className='mr-2 h-4 w-4' />
                  Sign In
                </Button>
              </Link>
              <Link href='/signup'>
                <Button size='sm' className='w-full'>
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};
