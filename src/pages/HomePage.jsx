/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import Hero from '../sections/Hero.jsx';
import Statues from '../sections/Statues.jsx';
import ComingLater from '../sections/ComingLater.jsx';
import About from '../sections/About.jsx';
import Process from '../sections/Process.jsx';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Statues />
      <ComingLater />
      <About />
      <Process />
    </main>
  );
}
