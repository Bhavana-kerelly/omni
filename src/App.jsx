import React, { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import DoctorsPage from './pages/DoctorsPage';
import AboutPage from './pages/AboutPage';
import HomeHeader from './components/HomePage/HomeHeader';
import HomeFooter from './components/HomePage/HomeFooter';
import CinematicSpecialtyHero from './components/CinematicSpecialtyHero';
import SpecialtyDetailsSection from './components/SpecialtyDetailsSection';

export default function App() {
  const getInitialView = () => {
    const hash = window.location.hash || '';
    if (hash.includes('about')) {
      return 'about';
    }
    if (hash.includes('doctors') || hash.includes('doctor')) {
      return 'doctors';
    }
    if (hash.includes('specialities') || hash.includes('explore')) {
      return 'specialities';
    }
    return 'home';
  };

  const [currentView, setCurrentView] = useState(getInitialView);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      if (hash.includes('about')) {
        setCurrentView('about');
      } else if (hash.includes('doctors') || hash.includes('doctor')) {
        setCurrentView('doctors');
      } else if (hash.includes('specialities') || hash.includes('explore')) {
        setCurrentView('specialities');
      } else if (!hash || hash === '#home' || hash === '#') {
        setCurrentView('home');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view) => {
    setCurrentView(view);
    if (view === 'about') {
      window.location.hash = '#about';
    } else if (view === 'doctors') {
      window.location.hash = '#doctors';
    } else if (view === 'specialities') {
      window.location.hash = '#specialities';
    } else {
      window.location.hash = '#home';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="omni-app">
      {currentView === 'about' ? (
        <AboutPage onNavigate={handleNavigate} />
      ) : currentView === 'doctors' ? (
        <DoctorsPage onNavigate={handleNavigate} />
      ) : currentView === 'specialities' ? (
        <div className="specialities-page-wrapper">
          <HomeHeader currentView="specialities" onNavigate={handleNavigate} />
          <main>
            <CinematicSpecialtyHero />
            <SpecialtyDetailsSection />
          </main>
          <HomeFooter onNavigate={handleNavigate} />
        </div>
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}
    </div>
  );
}
