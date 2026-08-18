import React from 'react';
import { Activity, PhoneCall, ShieldCheck, Heart } from 'lucide-react';

export default function HomeFooter({ onNavigate }) {
  const handleNavClick = (e, view, anchor) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
    }
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <footer className="home-footer" role="contentinfo">
      <div className="section-container">
        {/* Footer Top Grid */}
        <div className="footer-grid">
          {/* Brand & Emergency Callout */}
          <div className="footer-brand-col">
            <div className="footer-logo-row">
              <img 
                src="/omni-logo.png" 
                onError={(e) => { e.currentTarget.src = '/omni-logo.svg'; }}
                alt="OMNI Hospitals" 
                className="footer-brand-img"
              />
            </div>

            <p className="footer-brand-bio">
              A premier healthcare institution delivering tertiary super speciality medical care, 
              robotic surgical innovations, and compassionate patient care across Telangana & Andhra Pradesh.
            </p>

            <div className="footer-emergency-box">
              <PhoneCall size={18} className="pulse-icon" />
              <div>
                <span className="emergency-lbl">24/7 EMERGENCY HELPLINE</span>
                <span className="emergency-num">1800 102 1234</span>
              </div>
            </div>
          </div>

          {/* Column 1: CARE */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">CARE & SPECIALITIES</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#specialities" onClick={(e) => handleNavClick(e, 'specialities')}>
                  5 Cinematic Specialties
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'home', 'doctors')}>
                  Cardiology & Vascular
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'home', 'doctors')}>
                  Neurology & Neurosurgery
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'home', 'doctors')}>
                  Robotic Surgery Program
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'home', 'doctors')}>
                  Orthopedics & Joint Replacement
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'home', 'doctors')}>
                  Gastroenterology & Hepatology
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: PATIENTS */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">PATIENT SERVICES</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'doctors')}>
                  Find a Specialist
                </a>
              </li>
              <li>
                <a href="#doctors" onClick={(e) => handleNavClick(e, 'doctors')}>
                  Book Appointment
                </a>
              </li>
              <li>
                <a href="#packages" onClick={(e) => handleNavClick(e, 'home', 'packages')}>
                  Preventive Health Checks
                </a>
              </li>
              <li>
                <a href="#patient-journey" onClick={(e) => handleNavClick(e, 'home', 'patient-journey')}>
                  Patient Journey Guide
                </a>
              </li>
              <li>
                <a href="#quick-care" onClick={(e) => handleNavClick(e, 'home', 'quick-care')}>
                  Second Opinion Board
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  Telemedicine Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: OMNI NETWORK */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">HOSPITAL NETWORK</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  OMNI Lakdikapul, Hyderabad
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  OMNI Miyapur, Hyderabad
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  OMNI Kothapet, Hyderabad
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  OMNI Vizag (Ram Nagar)
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  Giggles by OMNI, Vizag
                </a>
              </li>
              <li>
                <a href="#hospitals" onClick={(e) => handleNavClick(e, 'home', 'hospitals')}>
                  OMNI Kurnool
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="accreditation-row">
            <ShieldCheck size={16} className="acc-icon" />
            <span>NABH Accredited Tertiary Hospitals • NABL Certified Diagnostic Laboratories</span>
          </div>

          <div className="copyright-row">
            <span>© {new Date().getFullYear()} OMNI Hospitals. All Rights Reserved.</span>
            <div className="legal-links">
              <a href="#privacy">Privacy Policy</a>
              <span>•</span>
              <a href="#terms">Terms of Service</a>
              <span>•</span>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
