import React, { useState, useEffect } from 'react';
import { Activity, PhoneCall, Calendar, Menu, X } from 'lucide-react';

export default function HomeHeader({ currentView, onNavigate }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetView, anchorId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (targetView && onNavigate) {
      onNavigate(targetView);
    }
    
    if (anchorId) {
      setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <header className={`home-header ${isScrolled ? 'scrolled' : 'transparent'}`}>
      <div className="header-container">
        {/* Brand Logo */}
        <a 
          href="/" 
          className="header-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Omni Hospitals Home"
        >
          <img 
            src="/omni-logo.png" 
            onError={(e) => { e.currentTarget.src = '/omni-logo.svg'; }}
            alt="OMNI Hospitals" 
            className="header-brand-img"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul className="nav-list">
            <li>
              <a 
                href="#about" 
                className={`nav-item ${currentView === 'about' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'about')}
              >
                About Us
              </a>
            </li>
            <li>
              <a 
                href="#specialities" 
                className={`nav-item ${currentView === 'specialities' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'specialities')}
              >
                Specialities
              </a>
            </li>
            <li>
              <a 
                href="#doctors" 
                className={`nav-item ${currentView === 'doctors' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'doctors')}
              >
                Doctors
              </a>
            </li>
            <li>
              <a 
                href="#blogs" 
                className="nav-item"
                onClick={(e) => handleLinkClick(e, 'home', 'blogs')}
              >
                Blogs
              </a>
            </li>
            <li>
              <a 
                href="#hospitals" 
                className="nav-item"
                onClick={(e) => handleLinkClick(e, 'home', 'hospitals')}
              >
                Hospitals
              </a>
            </li>
            <li>
              <a 
                href="#technology" 
                className="nav-item"
                onClick={(e) => handleLinkClick(e, 'home', 'technology')}
              >
                Technology
              </a>
            </li>
          </ul>
        </nav>

        {/* Header Right Action CTA */}
        <div className="header-actions">
          <a 
            href="#doctors" 
            className="header-book-btn"
            onClick={(e) => handleLinkClick(e, 'doctors')}
          >
            <Calendar size={15} aria-hidden="true" />
            <span>BOOK APPOINTMENT</span>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button 
            type="button" 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-list">
            <li>
              <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
                About Us
              </a>
            </li>
            <li>
              <a href="#specialities" onClick={(e) => handleLinkClick(e, 'specialities')}>
                Specialities
              </a>
            </li>
            <li>
              <a href="#doctors" onClick={(e) => handleLinkClick(e, 'doctors')}>
                Find Doctors
              </a>
            </li>
            <li>
              <a href="#blogs" onClick={(e) => handleLinkClick(e, 'home', 'blogs')}>
                Medical Insights & Blogs
              </a>
            </li>
            <li>
              <a href="#hospitals" onClick={(e) => handleLinkClick(e, 'home', 'hospitals')}>
                Omni Hospitals Network
              </a>
            </li>
            <li>
              <a href="#technology" onClick={(e) => handleLinkClick(e, 'home', 'technology')}>
                Robotic Surgery & Tech
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
