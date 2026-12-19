/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { about } from '../content.js';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

export default function About() {
  return (
    <section id="about" className="band band-light">
      <div className="container about">
        <Reveal className="about-portrait-wrap">
          <Photo className="about-portrait" src={about.photo} alt={about.photoAlt} placeholder={about.photoPlaceholder} />
        </Reveal>
        <Reveal className="about-text">
          <p className="eyebrow">{about.smallTitle}</p>
          <h2>{about.title}</h2>
          <p className="lead">{about.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
