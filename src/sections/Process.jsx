/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { process } from '../content.js';
import Reveal from '../components/Reveal.jsx';

export default function Process() {
  return (
    <section id="made" className="band band-dark">
      <div className="container">
        <Reveal as="h2">{process.title}</Reveal>
        <ol className="steps">
          {process.steps.map((step, index) => (
            <Reveal as="li" key={step.title} style={{ transitionDelay: `${index * 120}ms` }}>
              <span className="step-mark">{step.mark}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
