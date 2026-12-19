/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { process } from '../content.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="made" className="band band-dark">
      <div className="container">
        <Reveal as="h2">{t(process.title)}</Reveal>
        <ol className="steps">
          {process.steps.map((step, index) => (
            <Reveal as="li" key={index} style={{ transitionDelay: `${index * 120}ms` }}>
              <span className="step-mark">{step.mark}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
