import type { Link } from '../types';

export function Links({ links }: { links: Link[] }) {
  return (
    <p className="links">
      {links.map((link) => (
        <a key={link.href + link.label} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
        </a>
      ))}
    </p>
  );
}
