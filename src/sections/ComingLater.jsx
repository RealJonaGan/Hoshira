/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { comingLater } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function ComingLater() {
  const { t } = useLanguage();

  return (
    <section id="later" className="band">
      <div className="container split">
        <Reveal>
          <p className="eyebrow">{t(comingLater.smallTitle)}</p>
          <h2>{t(comingLater.title)}</h2>
        </Reveal>
        <div className="upcoming">
          {comingLater.items.map((item, index) => (
            <Reveal key={index} className="upcoming-item">
              <h3>{t(item.title)}</h3>
              <p className="muted">{t(item.text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
