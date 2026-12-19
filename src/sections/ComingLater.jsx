/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { comingLater } from '../content.js';
import Reveal from '../components/Reveal.jsx';

export default function ComingLater() {
  return (
    <section id="later" className="band">
      <div className="container split">
        <Reveal>
          <p className="eyebrow">{comingLater.smallTitle}</p>
          <h2>{comingLater.title}</h2>
        </Reveal>
        <div className="upcoming">
          {comingLater.items.map((item) => (
            <Reveal key={item.title} className="upcoming-item">
              <h3>{item.title}</h3>
              <p className="muted">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
