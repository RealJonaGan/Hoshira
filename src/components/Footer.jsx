/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { footer, settings, whatsappUrl } from '../content.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">{settings.brandName}</p>
        <p className="muted">© {new Date().getFullYear()} {settings.brandName}</p>
      </div>
      <div className="footer-links">
        <a href={`mailto:${settings.email}`}>{settings.email}</a>
        <a href={whatsappUrl}>{footer.whatsappLink}</a>
        <a href="#contact">{footer.contactFormLink}</a>
      </div>
    </footer>
  );
}
