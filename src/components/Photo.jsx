/* © 2026 Hoshira. All rights reserved. See LICENSE. */
/** Shows a photo, or a soft placeholder with a label when there is none yet. */
export default function Photo({ src, alt, placeholder, className }) {
  return (
    <div className={className}>
      {src ? <img src={src} alt={alt} loading="lazy" /> : <span>{placeholder}</span>}
    </div>
  );
}
