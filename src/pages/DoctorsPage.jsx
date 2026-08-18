import React, { useState, useMemo } from 'react';
import { Search, MapPin, Calendar, Award, ChevronDown, Check, X, Filter, Stethoscope, Clock, Globe } from 'lucide-react';
import HomeHeader from '../components/HomePage/HomeHeader';
import HomeFooter from '../components/HomePage/HomeFooter';
import { DOCTORS_DATA, SPECIALTY_CATEGORIES, LOCATION_OPTIONS } from '../data/doctorsData';

export default function DoctorsPage({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [selectedLocation, setSelectedLocation] = useState('All Hospitals');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedDoctorModal, setSelectedDoctorModal] = useState(null);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState(false);

  // Filter Doctors dynamically by search query, specialty, and location
  const filteredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((doc) => {
      // 1. Search Query Filter (Matches Name, Specialty, Designation, Branch)
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.deptTag.toLowerCase().includes(q) ||
        doc.designation.toLowerCase().includes(q) ||
        doc.branch.toLowerCase().includes(q);

      // 2. Specialty Filter
      const matchesSpecialty =
        selectedSpecialty === 'All Specialties' ||
        doc.specialty.toLowerCase() === selectedSpecialty.toLowerCase() ||
        doc.deptTag.toLowerCase().includes(selectedSpecialty.toLowerCase());

      // 3. Location Filter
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
    <div className="omni-doctors-page-wrapper">
      {/* 1. Header Navbar */}
      <HomeHeader currentView="doctors" onNavigate={onNavigate} />

      <main className="doctors-page-main">
        
        {/* 2. EDITORIAL HERO SECTION */}
        <section className="doctors-hero-section">
          <div className="doctors-hero-container">
            <div className="doctors-hero-content">
              <div className="hero-eyebrow">
                <span className="eyebrow-dash" />
                <span>EXPERT MEDICAL FACULTY</span>
              </div>
              <h1 className="doctors-hero-title">
                FIND THE RIGHT <br />
                <span className="title-highlight">SPECIALIST FOR YOU.</span>
              </h1>
              <p className="doctors-hero-subtitle">
                Connect with highly experienced consultants across OMNI Hospitals. Dedicated multi-disciplinary specialists delivering compassionate, world-class healthcare.
              </p>

              {/* Hero Search Box */}
              <div className="doctors-search-box">
                <div className="search-input-wrapper">
                  <Search className="search-icon" size={20} />
                  <input
                    type="text"
                    className="doctors-search-input"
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
            <div className="doctors-hero-visual">
              <div className="hero-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=900&auto=format&fit=crop"
                  alt="OMNI Specialist Doctor"
                  className="hero-doc-img"
                />
                <div className="hero-badge-card">
                  <Award className="badge-icon" size={22} />
                  <div>
                    <span className="badge-value">100+</span>
                    <span className="badge-label">Senior Consultants</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. REFINED FILTER BAR SECTION */}
        <section className="doctors-filter-bar-section">
          <div className="filter-bar-container">
            <div className="filter-dropdowns-group">
              
              {/* Specialty Select */}
              <div className="filter-select-wrapper">
                <label className="filter-label">SPECIALTY</label>
                <div className="select-input-box">
                  <Stethoscope size={16} className="select-icon" />
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => {
                      setSelectedSpecialty(e.target.value);
                      setVisibleCount(6);
                    }}
                    className="filter-select"
                  >
                    {SPECIALTY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="select-arrow" />
                </div>
              </div>

              {/* Location Select */}
              <div className="filter-select-wrapper">
                <label className="filter-label">HOSPITAL LOCATION</label>
                <div className="select-input-box">
                  <MapPin size={16} className="select-icon" />
                  <select
                    value={selectedLocation}
                    onChange={(e) => {
                      setSelectedLocation(e.target.value);
                      setVisibleCount(6);
                    }}
                    className="filter-select"
                  >
                    {LOCATION_OPTIONS.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="select-arrow" />
                </div>
              </div>

            </div>

            {/* Results Count & Reset */}
            <div className="filter-summary-row">
              <span className="results-count-text">
                Showing <strong>{filteredDoctors.length}</strong> {filteredDoctors.length === 1 ? 'Specialist' : 'Specialists'}
              </span>
              {(selectedSpecialty !== 'All Specialties' || selectedLocation !== 'All Hospitals' || searchQuery) && (
                <button type="button" className="reset-filters-btn" onClick={handleResetFilters}>
                  <span>Clear All Filters</span>
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* 4. FEATURED SENIOR SPECIALISTS */}
        {!searchQuery && selectedSpecialty === 'All Specialties' && selectedLocation === 'All Hospitals' && (
          <section className="featured-specialists-section">
            <div className="featured-container">
              <div className="section-header-compact">
                <span className="section-tag">SENIOR CONSULTANTS</span>
                <h2 className="section-title">FEATURED SPECIALISTS</h2>
              </div>

              <div className="featured-grid">
                {featuredDoctors.slice(0, 3).map((doc) => (
                  <div key={doc.id} className="featured-card">
                    <div className="featured-card-img-wrapper">
                      <img src={doc.image} alt={doc.name} className="featured-card-img" />
                    </div>
                    <div className="featured-card-info">
                      <span className="featured-dept">{doc.deptTag}</span>
                      <h3 className="featured-doc-name">{doc.name}</h3>
                      <p className="featured-doc-desig">{doc.designation}</p>
                      <p className="featured-doc-qual">{doc.qualifications}</p>
                      <div className="featured-location-tag">
                        <MapPin size={13} />
                        <span>{doc.branch}</span>
                      </div>
                      <button
                        type="button"
                        className="featured-cta-btn"
                        onClick={() => setSelectedDoctorModal(doc)}
                      >
                        <span>VIEW PROFILE →</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. MAIN DOCTOR DIRECTORY GRID */}
        <section className="doctors-directory-section">
          <div className="directory-container">
            <div className="section-header-compact">
              <span className="section-tag">DIRECTORY</span>
              <h2 className="section-title">OUR SPECIALISTS</h2>
              <p className="section-desc">
                Meet the specialists dedicated to delivering expert, compassionate healthcare across OMNI Hospitals.
              </p>
            </div>

            {filteredDoctors.length > 0 ? (
              <>
                <div className="doctors-grid">
                  {filteredDoctors.slice(0, visibleCount).map((doc) => (
                    <div key={doc.id} className="doctor-card">
                      <div className="doc-card-image-box">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="doc-card-img"
                          loading="lazy"
                        />
                        <div className="doc-card-badge">{doc.specialty}</div>
                      </div>

                      <div className="doc-card-content">
                        <h3 className="doc-card-name">{doc.name}</h3>
                        <p className="doc-card-desig">{doc.designation}</p>
                        <p className="doc-card-qual">{doc.qualifications}</p>
                        
                        <div className="doc-card-meta-row">
                          <div className="meta-item">
                            <MapPin size={13} className="meta-icon" />
                            <span>{doc.branch}</span>
                          </div>
                          {doc.experience && (
                            <div className="meta-item">
                              <Award size={13} className="meta-icon" />
                              <span>{doc.experience} Exp.</span>
                            </div>
                          )}
                        </div>

                        <div className="doc-card-actions">
                          <button
                            type="button"
                            className="doc-btn-profile"
                            onClick={() => setSelectedDoctorModal(doc)}
                          >
                            <span>VIEW PROFILE</span>
                          </button>
                          <button
                            type="button"
                            className="doc-btn-book"
                            onClick={() => setSelectedDoctorModal(doc)}
                          >
                            <span>BOOK APPOINTMENT →</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Load More Button */}
                {visibleCount < filteredDoctors.length && (
                  <div className="load-more-wrapper">
                    <button type="button" className="load-more-btn" onClick={handleLoadMore}>
                      <span>LOAD MORE SPECIALISTS</span>
                    </button>
                    <span className="load-more-counter">
                      Showing {Math.min(visibleCount, filteredDoctors.length)} of {filteredDoctors.length} specialists
                    </span>
                  </div>
                )}
              </>
            ) : (
              /* Empty State */
              <div className="doctors-empty-state">
                <Stethoscope size={48} className="empty-icon" />
                <h3 className="empty-title">NO SPECIALISTS FOUND</h3>
                <p className="empty-desc">
                  We couldn't find any doctor matching your search query or active filter selections.
                </p>
                <button type="button" className="reset-filters-btn" onClick={handleResetFilters}>
                  <span>CLEAR ALL FILTERS</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 6. SPECIALTY DISCOVERY QUICK NAV */}
        <section className="specialty-discovery-section">
          <div className="discovery-container">
            <h3 className="discovery-title">FIND CARE BY SPECIALTY</h3>
            <div className="specialty-pills-row">
              {SPECIALTY_CATEGORIES.filter((c) => c !== 'All Specialties').map((dept) => (
                <button
                  key={dept}
                  type="button"
                  className={`specialty-pill-btn ${selectedSpecialty === dept ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedSpecialty(dept);
                    setVisibleCount(6);
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
                >
                  <span>{dept}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 7. NOT SURE WHICH SPECIALIST YOU NEED CTA */}
        <section className="doctors-cta-section">
          <div className="cta-banner-container">
            <div className="cta-banner-content">
              <span className="cta-tag">PERSONALIZED CARE GUIDANCE</span>
              <h2 className="cta-title">NOT SURE WHICH SPECIALIST YOU NEED?</h2>
              <p className="cta-desc">
                Our clinical assistance team will help match your symptoms with the right department and doctor at OMNI Hospitals.
              </p>
              <div className="cta-actions">
                <a href="tel:+918008000000" className="cta-primary-btn">
                  <span>TALK TO A CARE COUNSELOR →</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 8. DOCTOR PROFILE & BOOKING MODAL */}
      {selectedDoctorModal && (
        <div className="doctor-modal-backdrop" onClick={() => setSelectedDoctorModal(null)}>
          <div className="doctor-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => {
                setSelectedDoctorModal(null);
                setBookingSuccessMsg(false);
              }}
            >
              <X size={20} />
            </button>

            <div className="modal-grid">
              <div className="modal-left">
                <img
                  src={selectedDoctorModal.image}
                  alt={selectedDoctorModal.name}
                  className="modal-doc-img"
                />
                <div className="modal-left-meta">
                  <span className="modal-dept-tag">{selectedDoctorModal.deptTag}</span>
                  <h2 className="modal-doc-name">{selectedDoctorModal.name}</h2>
                  <p className="modal-doc-desig">{selectedDoctorModal.designation}</p>
                </div>
              </div>

              <div className="modal-right">
                <h3 className="modal-section-heading">DOCTOR PROFILE & AVAILABILITY</h3>
                
                <div className="profile-detail-item">
                  <Award size={16} className="detail-icon" />
                  <div>
                    <strong>Qualifications:</strong>
                    <p>{selectedDoctorModal.qualifications}</p>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <MapPin size={16} className="detail-icon" />
                  <div>
                    <strong>Hospital Branch:</strong>
                    <p>{selectedDoctorModal.branch}</p>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <Clock size={16} className="detail-icon" />
                  <div>
                    <strong>Consultation Hours:</strong>
                    <p>{selectedDoctorModal.availability}</p>
                  </div>
                </div>

                <div className="profile-detail-item">
                  <Globe size={16} className="detail-icon" />
                  <div>
                    <strong>Languages Spoken:</strong>
                    <p>{selectedDoctorModal.languages.join(', ')}</p>
                  </div>
                </div>

                <div className="modal-bio-box">
                  <p>{selectedDoctorModal.bio}</p>
                </div>

                {/* Booking Form Simulation */}
                {bookingSuccessMsg ? (
                  <div className="booking-success-box">
                    <Check size={24} className="success-icon" />
                    <div>
                      <h4>Appointment Request Sent!</h4>
                      <p>Our team will contact you shortly to confirm your consultation slot with {selectedDoctorModal.name}.</p>
                    </div>
                  </div>
                ) : (
                  <form
                    className="modal-booking-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setBookingSuccessMsg(true);
                    }}
                  >
                    <h4>Book Consultation with {selectedDoctorModal.name}</h4>
                    <div className="form-fields-grid">
                      <input type="text" required placeholder="Patient Full Name *" className="modal-input" />
                      <input type="tel" required placeholder="Phone Number *" className="modal-input" />
                      <input type="date" required className="modal-input" />
                    </div>
                    <button type="submit" className="modal-submit-btn">
                      <span>CONFIRM APPOINTMENT REQUEST →</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. Footer */}
      <HomeFooter onNavigate={onNavigate} />
    </div>
  );
}
