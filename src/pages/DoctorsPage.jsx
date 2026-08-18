import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Award, 
  ChevronDown, 
  Check, 
  X, 
  Stethoscope, 
  Clock, 
  Globe, 
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import HomeHeader from '../components/HomePage/HomeHeader';
import HomeFooter from '../components/HomePage/HomeFooter';
import { DOCTORS_DATA, SPECIALTY_CATEGORIES, LOCATION_OPTIONS } from '../data/doctorsData';
import './DoctorsPageRedesign.css';

export default function DoctorsPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [selectedLocation, setSelectedLocation] = useState('All Hospitals');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedDoctorModal, setSelectedDoctorModal] = useState(null);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(false);
  const [activeFeaturedIndex, setActiveFeaturedIndex] = useState(0);

  // Hover state for interactive Doctor Directory Row
  const [hoveredDoctor, setHoveredDoctor] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Mouse tracking for floating portrait effect on desktop
  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  // Lock body scroll when profile modal is open
  useEffect(() => {
    if (selectedDoctorModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedDoctorModal]);

  // Filter Doctors dynamically by search query, specialty, and location
  const filteredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((doc) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.deptTag.toLowerCase().includes(q) ||
        doc.designation.toLowerCase().includes(q) ||
        doc.branch.toLowerCase().includes(q);

      const matchesSpecialty =
        selectedSpecialty === 'All Specialties' ||
        doc.specialty.toLowerCase() === selectedSpecialty.toLowerCase() ||
        doc.deptTag.toLowerCase().includes(selectedSpecialty.toLowerCase());

      const matchesLocation =
        selectedLocation === 'All Hospitals' ||
        doc.branch.toLowerCase().includes(selectedLocation.toLowerCase()) ||
        doc.location.toLowerCase().includes(selectedLocation.toLowerCase());

      return matchesQuery && matchesSpecialty && matchesLocation;
    });
  }, [searchQuery, selectedSpecialty, selectedLocation]);

  const featuredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((d) => d.featured);
  }, []);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedSpecialty('All Specialties');
    setSelectedLocation('All Hospitals');
    setVisibleCount(6);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="omni-apple-wrapper" onMouseMove={handleMouseMove}>
      {/* 1. Header Navbar */}
      <HomeHeader currentView="doctors" onNavigate={onNavigate} />

      {/* 2. BACKGROUND SYSTEM: Technical Medical Grid & Light Glows */}
      <div className="omni-tech-bg" aria-hidden="true">
        <div className="bg-grid-layer" />
        <div className="bg-glow-teal" />
        <div className="bg-glow-blue" />
        <div className="bg-particles-layer" />
      </div>

      <main className="omni-apple-main">
        
        {/* 3. CINEMATIC HERO SECTION */}
        <section className="omni-hero-section">
          <div className="omni-container hero-container">
            <div className="hero-text-content">
              <div className="hero-eyebrow">
                <span className="eyebrow-pulse" />
                <span>EXPERT MEDICAL FACULTY</span>
              </div>
              <h1 className="hero-title">
                FIND THE RIGHT <br />
                <span className="hero-title-accent">SPECIALIST FOR YOU.</span>
              </h1>
              <p className="hero-subtitle">
                Connect with highly experienced consultants across OMNI Hospitals. Dedicated multi-disciplinary specialists delivering compassionate, world-class healthcare.
              </p>

              {/* 4. APPLE-STYLE HERO SEARCH */}
              <div className="hero-search-wrapper">
                <div className="apple-search-bar">
                  <Search className="search-icon" size={20} />
                  <input
                    type="text"
                    className="apple-search-input"
                    placeholder="Search doctor name, specialty, or condition..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(6);
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="clear-search-btn"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <div className="hero-visual-composition">
              <div className="portrait-mask-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                  alt="OMNI Medical Specialist"
                  className="portrait-hero-img"
                />
                <div className="hero-portrait-overlay" />
              </div>

              {/* Elegant Floating Metadata Badges */}
              <div className="floating-meta badge-top-right">
                <span className="meta-number">100+</span>
                <span className="meta-label">Senior Consultants</span>
              </div>

              <div className="floating-meta badge-bottom-left">
                <Sparkles size={16} className="sparkle-icon" />
                <div>
                  <span className="meta-title">SPECIALIST CARE</span>
                  <span className="meta-subtitle">Multi-Disciplinary Expertise</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EDITORIAL SPECIALTY CONSTELLATION DISCOVERY */}
        <section className="specialty-discovery-section">
          <div className="omni-container">
            <div className="section-header">
              <span className="section-eyebrow">EXPLORE BY DEPARTMENT</span>
              <h2 className="section-title">SPECIALTY DISCOVERY</h2>
            </div>

            <div className="specialty-grid-constellation">
              {SPECIALTY_CATEGORIES.map((category) => {
                const isActive = selectedSpecialty === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`specialty-grid-node ${isActive ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedSpecialty(category);
                      setVisibleCount(6);
                    }}
                  >
                    <span className="node-text">{category}</span>
                    <span className="node-indicator" />
                  </button>
                );
              })}
            </div>

            {/* Refined Location Filter Controls */}
            <div className="secondary-controls-bar">
              <div className="location-filter-chip">
                <MapPin size={14} className="control-icon" />
                <span className="control-label">LOCATION:</span>
                <select
                  value={selectedLocation}
                  onChange={(e) => {
                    setSelectedLocation(e.target.value);
                    setVisibleCount(6);
                  }}
                  className="location-select"
                >
                  {LOCATION_OPTIONS.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="select-arrow" />
              </div>

              <div className="filter-summary-info">
                <span>Showing <strong>{filteredDoctors.length}</strong> {filteredDoctors.length === 1 ? 'Specialist' : 'Specialists'}</span>
                {(selectedSpecialty !== 'All Specialties' || selectedLocation !== 'All Hospitals' || searchQuery) && (
                  <button type="button" className="reset-filter-link" onClick={handleResetFilters}>
                    Clear filters <X size={13} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 6. FEATURED SPECIALISTS — PREMIUM HORIZONTAL EDITORIAL GALLERY */}
        {!searchQuery && selectedSpecialty === 'All Specialties' && selectedLocation === 'All Hospitals' && (
          <section className="featured-gallery-section">
            <div className="omni-container">
              <div className="section-header flex-between">
                <div>
                  <span className="section-eyebrow">SENIOR FACULTY</span>
                  <h2 className="section-title">FEATURED CONSULTANTS</h2>
                </div>
                <div className="gallery-nav-controls">
                  <button 
                    className="gallery-nav-btn"
                    onClick={() => setActiveFeaturedIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeFeaturedIndex === 0}
                    aria-label="Previous specialist"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button 
                    className="gallery-nav-btn"
                    onClick={() => setActiveFeaturedIndex((prev) => Math.min(featuredDoctors.length - 1, prev + 1))}
                    disabled={activeFeaturedIndex >= featuredDoctors.length - 1}
                    aria-label="Next specialist"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              <div className="featured-carousel-viewport">
                <div 
                  className="featured-carousel-track" 
                  style={{ transform: `translateX(-${activeFeaturedIndex * 100}%)` }}
                >
                  {featuredDoctors.slice(0, 5).map((doc) => (
                    <div key={doc.id} className="featured-slide">
                      <div className="featured-slide-card">
                        <div className="featured-image-col">
                          <img src={doc.image} alt={doc.name} className="featured-portrait" />
                          <div className="featured-dept-tag">{doc.deptTag}</div>
                        </div>

                        <div className="featured-info-col">
                          <span className="featured-branch-label">
                            <MapPin size={13} /> {doc.branch}
                          </span>
                          <h3 className="featured-name">{doc.name}</h3>
                          <p className="featured-desig">{doc.designation}</p>
                          <p className="featured-qual">{doc.qualifications}</p>
                          
                          <div className="featured-actions">
                            <button
                              type="button"
                              className="apple-button-primary"
                              onClick={() => setSelectedDoctorModal(doc)}
                            >
                              <span>VIEW PROFILE</span>
                              <ArrowUpRight size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7. EDITORIAL DOCTOR DIRECTORY (Horizontal Rows with Cursor Reveal) */}
        <section className="directory-section">
          <div className="omni-container">
            <div className="section-header">
              <span className="section-eyebrow">FACULTY DIRECTORY</span>
              <h2 className="section-title">ALL SPECIALISTS</h2>
            </div>

            {filteredDoctors.length > 0 ? (
              <div className="editorial-directory-list">
                
                {/* Table Headings for Large Screens */}
                <div className="directory-list-header">
                  <span className="col-num">#</span>
                  <span className="col-name">NAME & DESIGNATION</span>
                  <span className="col-spec">SPECIALTY</span>
                  <span className="col-hosp">HOSPITAL BRANCH</span>
                  <span className="col-exp">EXPERIENCE</span>
                  <span className="col-action">ACTION</span>
                </div>

                {filteredDoctors.slice(0, visibleCount).map((doc, idx) => (
                  <div
                    key={doc.id}
                    className="doctor-row-item"
                    onMouseEnter={() => setHoveredDoctor(doc)}
                    onMouseLeave={() => setHoveredDoctor(null)}
                    onClick={() => setSelectedDoctorModal(doc)}
                  >
                    <div className="row-col col-num">
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    <div className="row-col col-name">
                      <div className="mobile-thumb">
                        <img src={doc.image} alt={doc.name} />
                      </div>
                      <div>
                        <h3 className="doc-row-name">{doc.name}</h3>
                        <p className="doc-row-desig">{doc.designation}</p>
                      </div>
                    </div>

                    <div className="row-col col-spec">
                      <span className="spec-badge">{doc.specialty}</span>
                    </div>

                    <div className="row-col col-hosp">
                      <span className="location-inline">
                        <MapPin size={13} /> {doc.branch}
                      </span>
                    </div>

                    <div className="row-col col-exp">
                      <span>{doc.experience ? `${doc.experience} Exp.` : 'Senior Consultant'}</span>
                    </div>

                    <div className="row-col col-action">
                      <button type="button" className="row-profile-btn" aria-label="View Profile">
                        <span>VIEW</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Floating Portrait Hover Box (Desktop Cursor Follow) */}
                {hoveredDoctor && (
                  <div
                    className="hover-cursor-portrait"
                    style={{
                      left: `${mousePos.x + 20}px`,
                      top: `${mousePos.y - 120}px`
                    }}
                  >
                    <img src={hoveredDoctor.image} alt={hoveredDoctor.name} />
                    <div className="cursor-portrait-info">
                      <strong>{hoveredDoctor.name}</strong>
                      <span>{hoveredDoctor.qualifications}</span>
                    </div>
                  </div>
                )}

                {/* 8. LOAD MORE CONTROL */}
                {visibleCount < filteredDoctors.length && (
                  <div className="load-more-container">
                    <button type="button" className="load-more-apple-btn" onClick={handleLoadMore}>
                      <span>LOAD MORE SPECIALISTS</span>
                      <span className="load-progress-pill">
                        {String(Math.min(visibleCount, filteredDoctors.length)).padStart(2, '0')} / {String(filteredDoctors.length).padStart(2, '0')}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* 9. MINIMAL EMPTY STATE */
              <div className="empty-state-card">
                <Stethoscope size={40} className="empty-icon" />
                <h3 className="empty-title">NO SPECIALISTS FOUND</h3>
                <p className="empty-desc">
                  We couldn't find any specialist matching your search query or selected criteria.
                </p>
                <button type="button" className="apple-button-primary" onClick={handleResetFilters}>
                  <span>CLEAR ALL FILTERS</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 10. NOT SURE WHICH SPECIALIST YOU NEED CTA */}
        <section className="care-counselor-cta-section">
          <div className="omni-container">
            <div className="cta-light-card">
              <div className="cta-card-content">
                <span className="cta-eyebrow">PERSONALIZED CARE GUIDANCE</span>
                <h2 className="cta-headline">NOT SURE WHICH SPECIALIST YOU NEED?</h2>
                <p className="cta-subtext">
                  Our clinical assistance team will analyze your symptoms and connect you with the appropriate department at OMNI Hospitals.
                </p>
                <a href="tel:+918008000000" className="apple-button-primary cta-btn">
                  <span>TALK TO A CARE COUNSELOR</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 11. DOCTOR PROFILE SHEET (APPLE-STYLE MODAL) */}
      {selectedDoctorModal && (
        <div className="apple-modal-overlay" onClick={() => setSelectedDoctorModal(null)}>
          <div className="apple-modal-sheet" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sheet-close-btn"
              onClick={() => {
                setSelectedDoctorModal(null);
                setBookingSuccessMsg(false);
              }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            <div className="sheet-body-grid">
              {/* Left Column: Portrait */}
              <div className="sheet-left-col">
                <div className="sheet-portrait-frame">
                  <img
                    src={selectedDoctorModal.image}
                    alt={selectedDoctorModal.name}
                    className="sheet-portrait-img"
                  />
                  <span className="sheet-dept-tag">{selectedDoctorModal.deptTag}</span>
                </div>
              </div>

              {/* Right Column: Profile & Booking */}
              <div className="sheet-right-col">
                <div className="sheet-header">
                  <span className="sheet-eyebrow">DOCTOR PROFILE & AVAILABILITY</span>
                  <h2 className="sheet-doctor-name">{selectedDoctorModal.name}</h2>
                  <p className="sheet-doctor-desig">{selectedDoctorModal.designation}</p>
                </div>

                <div className="sheet-details-grid">
                  <div className="sheet-detail-row">
                    <Award size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">Qualifications</span>
                      <p className="detail-value">{selectedDoctorModal.qualifications}</p>
                    </div>
                  </div>

                  <div className="sheet-detail-row">
                    <MapPin size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">Hospital Branch</span>
                      <p className="detail-value">{selectedDoctorModal.branch}</p>
                    </div>
                  </div>

                  <div className="sheet-detail-row">
                    <Clock size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">Consultation Hours</span>
                      <p className="detail-value">{selectedDoctorModal.availability}</p>
                    </div>
                  </div>

                  <div className="sheet-detail-row">
                    <Globe size={16} className="detail-icon" />
                    <div>
                      <span className="detail-label">Languages Spoken</span>
                      <p className="detail-value">{selectedDoctorModal.languages?.join(', ')}</p>
                    </div>
                  </div>
                </div>

                <div className="sheet-bio-box">
                  <p>{selectedDoctorModal.bio}</p>
                </div>

                {/* Booking Form Simulation */}
                <div className="sheet-booking-box">
                  {bookingSuccessMsg ? (
                    <div className="booking-success-message">
                      <div className="success-icon-bubble">
                        <Check size={22} />
                      </div>
                      <div>
                        <h4>Appointment Request Confirmed</h4>
                        <p>Our care team will reach out to confirm your consultation slot with {selectedDoctorModal.name}.</p>
                      </div>
                    </div>
                  ) : (
                    <form
                      className="sheet-booking-form"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setBookingSuccessMsg(true);
                      }}
                    >
                      <h4 className="form-title">Book Consultation</h4>
                      <div className="form-inputs-group">
                        <input type="text" required placeholder="Patient Full Name *" className="apple-form-input" />
                        <input type="tel" required placeholder="Phone Number *" className="apple-form-input" />
                        <input type="date" required className="apple-form-input" />
                      </div>
                      <button type="submit" className="apple-button-primary full-width">
                        <span>CONFIRM APPOINTMENT REQUEST</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 12. Footer */}
      <HomeFooter onNavigate={onNavigate} />
    </div>
  );
}