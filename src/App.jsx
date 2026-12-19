/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import HomePage from './pages/HomePage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';

/**
 * Very small router: "#contact" shows the contact page,
 * anything else shows the home page (and scrolls to that section).
 */
export default function App() {
  const route = useHashRoute();
  const isContact = route === 'contact';

  useEffect(() => {
    if (isContact || !route) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(route)?.scrollIntoView({ behavior: 'smooth' });
  }, [route, isContact]);

  return (
    <>
      <Header current={isContact ? 'contact' : ''} />
      {isContact ? <ContactPage /> : <HomePage />}
      <Footer />
      <WhatsAppButton />
    </>
  );
}
