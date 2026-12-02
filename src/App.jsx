import React, { useState, useEffect, useCallback } from 'react';
import { BUSINESS, VALID_ROUTES } from './data/siteData.js';
import { setupReveal } from './utils/reveal.js';
import { Ic } from './components/Icons.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import './index.css';

const ROUTE_TITLES = {
  home: `${BUSINESS.name} – Stone Sculptors, Karkala`,
  about: `About – ${BUSINESS.name}`,
  gallery: `Gallery – ${BUSINESS.name}`,
  contact: `Contact – ${BUSINESS.name}`,
};

function parseHashRoute() {
  const hash = window.location.hash.slice(1).toLowerCase();
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [galleryCategory, setGalleryCategory] = useState('All');

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || ROUTE_TITLES.home;
    const id = setTimeout(setupReveal, 50);
    return () => clearTimeout(id);
  }, [route]);

  const navigate = useCallback((targetRoute, category) => {
    const nextRoute = VALID_ROUTES.includes(targetRoute) ? targetRoute : 'home';
    if (nextRoute === 'gallery') {
      setGalleryCategory(category || 'All');
    }
    if (window.location.hash.slice(1).toLowerCase() === nextRoute) {
      window.scrollTo(0, 0);
    } else {
      window.location.hash = nextRoute;
    }
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'about':
        return <About onNavigate={navigate} />;
      case 'gallery':
        return (
          <Gallery
            onNavigate={navigate}
            initialCategory={galleryCategory}
            onCategoryChange={setGalleryCategory}
          />
        );
      case 'contact':
        return <Contact onNavigate={navigate} />;
      case 'home':
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <>
      <Header route={route} onNavigate={navigate} />
      <main id="main-content">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <a
        className="fab"
        href={`https://wa.me/${BUSINESS.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <Ic n="wa" />
      </a>
    </>
  );
}
