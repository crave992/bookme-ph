'use client';

import { useState } from 'react';

import { Container } from '@/components/ui/container';

import { HeaderActions } from './header-actions';
import { HeaderLogo } from './header-logo';
import { HeaderNav } from './header-nav';
import { MobileMenu } from './mobile-menu';
import { MobileMenuButton } from './mobile-menu-button';

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className='border-b bg-white shadow-sm'>
      <Container>
        <div className='flex h-16 items-center justify-between'>
          {/* Left Section: Logo + Navigation */}
          <div className='flex items-center space-x-8'>
            <HeaderLogo />
            <HeaderNav />
          </div>

          {/* Right Section: Actions + Mobile Menu */}
          <div className='flex items-center space-x-4'>
            <HeaderActions />
            <MobileMenuButton
              isOpen={isMobileMenuOpen}
              onToggle={toggleMobileMenu}
            />
          </div>
        </div>
        <MobileMenu isOpen={isMobileMenuOpen} />
      </Container>
    </header>
  );
};
