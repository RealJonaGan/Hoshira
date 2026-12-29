/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { CartProvider } from './shop/CartContext.jsx';
import './styles/global.css';
import './styles/shop.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </LanguageProvider>
  </StrictMode>
);
