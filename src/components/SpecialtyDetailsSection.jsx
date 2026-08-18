import React from 'react';
import { Sparkles } from 'lucide-react';

export default function SpecialtyDetailsSection() {
  const allSpecialtiesList = [
    { name: 'Cardiology & Vascular', count: '14 Specialists' },
    { name: 'Neurology & Neurosurgery', count: '12 Specialists' },
    { name: 'Orthopedics & Joint Replacement', count: '16 Specialists' },
    { name: 'Gastroenterology & Hepatology', count: '10 Specialists' },
    { name: 'Pulmonology & Respiratory Care', count: '9 Specialists' },
    { name: 'Oncology & Hematology', count: '15 Specialists' },
    { name: 'Nephrology & Urology', count: '11 Specialists' },
    { name: 'Endocrinology & Diabetology', count: '8 Specialists' }
  ];

  return (
    <section className="specialty-details-section" id="explore-cardiology">
      <div className="details-container">
        {/* STICKY LEFT SIDE — LOCKED IN PLACE */}
        <div className="details-left-sticky">
          <span className="details-header-tag">COMPLETE CARE DIRECTORY</span>
          <h2 className="details-title">30+ SPECIALITIES</h2>
          <p className="details-subtitle">
            One Destination for Complete Care
          </p>
          <p className="details-body">
            At Omni Hospitals, our multi-disciplinary centers of excellence deliver world-class medical expertise,
            ultra-modern surgical suites, and round-the-clock emergency interventions across all major medical domains.
          </p>

          <div className="left-sticky-badge">
            <Sparkles size={16} className="badge-sparkle" />
            <span>24/7 Multi-Disciplinary Emergency Care</span>
          </div>
        </div>

        {/* RIGHT SIDE SCROLLABLE GRID */}
        <div className="highlights-grid">
          {allSpecialtiesList.map((item, index) => (
            <div key={index} className="highlight-card">
              <h3 className="highlight-title">{item.name}</h3>
              <p className="highlight-desc">{item.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
