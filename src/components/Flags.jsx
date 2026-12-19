/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/** Small flag pictures for the language menu. Add a new one here if needed. */

function Netherlands() {
  return (
    <svg viewBox="0 0 9 6" aria-hidden="true">
      <rect width="9" height="6" fill="#21468B" />
      <rect width="9" height="4" fill="#FFFFFF" />
      <rect width="9" height="2" fill="#AE1C28" />
    </svg>
  );
}

function UnitedStates() {
  const stripes = Array.from({ length: 7 }, (_, i) => (
    <rect key={i} y={(i * 2 * 6) / 13} width="19" height={6 / 13} fill="#B22234" />
  ));
  return (
    <svg viewBox="0 0 19 6" preserveAspectRatio="none" aria-hidden="true">
      <rect width="19" height="6" fill="#FFFFFF" />
      {stripes}
      <rect width="7.6" height={(7 * 6) / 13} fill="#3C3B6E" />
    </svg>
  );
}

function UnitedKingdom() {
  return (
    <svg viewBox="0 0 60 30" aria-hidden="true">
      <clipPath id="uk-clip"><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
      <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath="url(#uk-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

const FLAGS = { nl: Netherlands, us: UnitedStates, gb: UnitedKingdom };

export default function Flag({ code }) {
  const Picture = FLAGS[code];
  return <span className="flag">{Picture ? <Picture /> : null}</span>;
}
