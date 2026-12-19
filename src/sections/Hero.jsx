/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { lazy, Suspense } from 'react';
import { hero, whatsappUrl } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { WhatsAppIcon } from '../components/Icons.jsx';

// The 3D scene is loaded separately so the text appears right away.
const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero-scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="hero-text">
        <p className="eyebrow">{t(hero.smallTitle)}</p>
        <h1>
          {t(hero.titleLine1)}
          <br />
          <em>{t(hero.titleLine2)}</em>
        </h1>
        <p className="lead">{t(hero.text)}</p>
        <div className="button-row">
          <a className="button button-dark" href="#contact">{t(hero.mainButton)}</a>
          <a className="button button-outline" href={whatsappUrl}>
            <WhatsAppIcon size={18} /> {t(hero.whatsappButton)}
          </a>
        </div>
        <p className="hint">{t(hero.hint)}</p>
      </div>
    </section>
  );
}
