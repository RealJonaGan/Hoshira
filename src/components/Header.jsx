/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { navigation, settings } from '../content.js';
import { StarIcon } from './Icons.jsx';

export default function Header({ current }) {
  return (
    <header className="site-header">
      <a href="#" className="logo" aria-label={`${settings.brandName}, home`}>
        <StarIcon />
        <span>{settings.brandName}</span>
      </a>
      <nav aria-label="Main">
        {navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === `#${current}` ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
