/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps every asset path relative, so the built site works
// from any folder or host (also inside a preview frame).
export default defineConfig({
  base: './',
  plugins: [react()],
});
