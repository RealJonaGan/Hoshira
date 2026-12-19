/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useReveal } from '../hooks/useReveal.js';

/** Wraps content so it gently rises into place when scrolled into view. */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
