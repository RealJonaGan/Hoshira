/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import AddedMessage from './components/AddedMessage.jsx';
import HomePage from './pages/HomePage.jsx';
import ShopPage from './pages/ShopPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import CartPage from './pages/CartPage.jsx';
import ReturnsPage from './pages/ReturnsPage.jsx';
import WithdrawalPage from './pages/WithdrawalPage.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import CompanyPage from './pages/CompanyPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';

const pages = {
  shop: ShopPage,
  product: ProductPage,
  cart: CartPage,
  returns: ReturnsPage,
  withdraw: WithdrawalPage,
  privacy: PrivacyPage,
  'about-company': CompanyPage,
  contact: ContactPage,
};

/**
 * Very small router. The first part of "#page/detail" picks the page:
 * "#cart" shows the cart, "#product/statue-2" shows that product.
 * Anything else shows the home page (and scrolls to that section).
 */
export default function App() {
  const route = useHashRoute();
  const [pageName, detail] = route.split('/');
  const isPage = Object.hasOwn(pages, pageName);
  const Page = isPage ? pages[pageName] : HomePage;

  useEffect(() => {
    if (isPage || !route) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(route)?.scrollIntoView({ behavior: 'smooth' });
  }, [route, isPage]);

  return (
    <>
      <Header current={isPage ? pageName : ''} />
      <Page key={route && isPage ? route : 'home'} detail={detail} />
      <Footer />
      <AddedMessage route={route} />
      <WhatsAppButton />
    </>
  );
}
