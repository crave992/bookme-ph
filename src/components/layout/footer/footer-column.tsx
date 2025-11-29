interface Link {
  label: string;
  href: string;
}

interface FooterColumnProps {
  title: string;
  links: Link[];
}

export const FooterColumn = ({ title, links }: FooterColumnProps) => {
  return (
    <div>
      <h4 className='mb-4 font-semibold'>{title}</h4>
      <ul className='space-y-2 text-sm text-gray-400'>
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href} className='transition-colors hover:text-white'>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
