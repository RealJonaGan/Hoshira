/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { statues } from '../content.js';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

export default function Statues() {
  return (
    <section id="statues" className="band band-light">
      <div className="container">
        <Reveal className="section-head">
          <h2>{statues.title}</h2>
          <p className="muted">{statues.intro}</p>
        </Reveal>

        <div className="statue-grid">
          {statues.items.map((statue, index) => (
            <Reveal as="article" className="statue-card" key={index} style={{ transitionDelay: `${index * 120}ms` }}>
              <Photo className="statue-photo" src={statue.photo} alt={statue.name} placeholder={statues.photoPlaceholder} />
              <div className="statue-caption">
                <span className="statue-name">{statue.name}</span>
                <span className="muted">{statue.size}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
