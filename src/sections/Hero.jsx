/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { lazy, Suspense } from 'react';
import { hero, whatsappUrl } from '../content.js';
import { WhatsAppIcon } from '../components/Icons.jsx';

// The 3D scene is loaded separately so the text appears right away.
const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="hero-text">
        <p className="eyebrow">{hero.smallTitle}</p>
        <h1>
          {hero.titleLine1}
          <br />
          <em>{hero.titleLine2}</em>
        </h1>
        <p className="lead">{hero.text}</p>
        <div className="button-row">
          <a className="button button-dark" href="#contact">{hero.mainButton}</a>
          <a className="button button-outline" href={whatsappUrl}>
            <WhatsAppIcon size={18} /> {hero.whatsappButton}
          </a>
        </div>
        <p className="hint">{hero.hint}</p>
      </div>
    </section>
  );
}
