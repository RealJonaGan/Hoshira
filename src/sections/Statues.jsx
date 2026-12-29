/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { products, statues } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

export default function Statues() {
  const { t } = useLanguage();

  return (
    <section id="statues" className="band band-light">
      <div className="container">
        <Reveal className="section-head">
          <h2>{t(statues.title)}</h2>
          <p className="muted">{t(statues.intro)}</p>
        </Reveal>

        <div className="statue-grid">
          {products.map((statue, index) => (
            <Reveal as="article" className="statue-card" key={statue.id} style={{ transitionDelay: `${index * 120}ms` }}>
              <a className="product-link" href={`#product/${statue.id}`}>
                <Photo className="statue-photo" src={statue.photo} alt={t(statue.name)} placeholder={t(statues.photoPlaceholder)} />
                <div className="statue-caption">
                  <span className="statue-name">{t(statue.name)}</span>
                  <span className="muted">{t(statue.size)}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
