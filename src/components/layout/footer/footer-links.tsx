import { FooterColumn } from '@/components/layout/footer/footer-column';

const servicesLinks = [
  { label: 'Childcare', href: '#' },
  { label: 'Beauty & Wellness', href: '#' },
  { label: 'Home Services', href: '#' },
  { label: 'Pet Care', href: '#' },
];

const companyLinks = [
  { label: 'About Us', href: '#' },
  { label: 'How It Works', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Contact', href: '#' },
];

const supportLinks = [
  { label: 'Help Center', href: '#' },
  { label: 'Safety', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Privacy Policy', href: '#' },
];

export const FooterLinks = () => {
  return (
    <>
      <FooterColumn title='Services' links={servicesLinks} />
      <FooterColumn title='Company' links={companyLinks} />
      <FooterColumn title='Support' links={supportLinks} />
    </>
  );
};
