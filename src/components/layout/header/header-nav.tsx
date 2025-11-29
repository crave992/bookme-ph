const navLinks = [
  { label: 'Find Services', href: '#' },
  { label: 'How it Works', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
];

export const HeaderNav = () => {
  return (
    <nav className='hidden items-center space-x-6 md:flex'>
      {navLinks.map((link, index) => (
        <a
          key={index}
          href={link.href}
          className='text-sm font-medium text-gray-600 transition-colors hover:text-blue-600'
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
};
