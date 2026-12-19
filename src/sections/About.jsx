/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { about } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="band band-light">
      <div className="container about">
        <Reveal className="about-portrait-wrap">
          <Photo className="about-portrait" src={about.photo} alt={t(about.photoAlt)} placeholder={t(about.photoPlaceholder)} />
        </Reveal>
        <Reveal className="about-text">
          <p className="eyebrow">{t(about.smallTitle)}</p>
          <h2>{t(about.title)}</h2>
          <p className="lead">{t(about.text)}</p>
        </Reveal>
      </div>
    </section>
  );
}
