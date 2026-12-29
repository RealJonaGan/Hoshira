/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { common, navigation, settings } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { StarIcon } from './Icons.jsx';
import CartLink from './CartLink.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function Header({ current }) {
  const { t } = useLanguage();

  return (
    <header className="site-header">
      <a href="#" className="logo" aria-label={`${settings.brandName}, ${t(common.home)}`}>
        <StarIcon />
        <span>{settings.brandName}</span>
      </a>
      <nav aria-label={t(common.mainMenu)}>
        {navigation.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === `#${current}` ? 'page' : undefined}
          >
            {t(link.label)}
          </a>
        ))}
      </nav>
      <CartLink isCurrent={current === 'cart'} />
      <LanguageSwitcher />
    </header>
  );
}
