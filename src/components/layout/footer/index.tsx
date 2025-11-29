import { FooterCopyright } from '@/components/layout/footer/footer-copyright';
import { FooterLinks } from '@/components/layout/footer/footer-links';
import { FooterLogo } from '@/components/layout/footer/footer-logo';
import { Container } from '@/components/ui/container';

export const Footer = () => {
  return (
    <footer className='bg-gray-900 py-12 text-white'>
      <Container>
        <div className='grid grid-cols-1 gap-8 md:grid-cols-4'>
          <FooterLogo />
          <FooterLinks />
        </div>
        <FooterCopyright />
      </Container>
    </footer>
  );
};
