/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { companyPage } from '../aboutCompany.js';
import { footer, settings, whatsappUrl } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">{settings.brandName}</p>
        <p className="muted">
          © {new Date().getFullYear()} {settings.brandName}. {t(footer.copyright)}
        </p>
      </div>
      <div className="footer-links">
        <a href={`mailto:${settings.email}`}>{settings.email}</a>
        <a href={whatsappUrl}>{t(footer.whatsappLink)}</a>
        <a href="#returns">{t(footer.returnsLink)}</a>
        <a href="#withdraw">{t(footer.withdrawLink)}</a>
        <a href="#about-company">{t(companyPage.title)}</a>
        <a href="#privacy">{t(footer.privacyLink)}</a>
        <a href="#contact">{t(footer.contactFormLink)}</a>
      </div>
    </footer>
  );
}
