import React from 'react';
import HeroActions from './HeroActions';

export default function HeroContent({ onFindDoctor, onBookAppointment }) {
  return (
    <div className="hero-main-content">
      {/* Small Outlined Pill Eyebrow */}
      <div className="hero-eyebrow-pill">
        <span className="eyebrow-dot" aria-hidden="true">•</span>
        <span className="eyebrow-text">SUPER SPECIALITY HEALTHCARE</span>
      </div>

      {/* Main Headline */}
      <h1 className="hero-main-headline">
        <span className="headline-line-white">ADVANCED CARE.</span>
        <span className="headline-line-blue">HUMAN AT HEART.</span>
      </h1>

      {/* Paragraph Description */}
      <p className="hero-description-paragraph">
        Comprehensive healthcare delivered through advanced technology, internationally trained specialists, 
        and compassionate, patient-first care across Telangana and Andhra Pradesh.
      </p>

      {/* Primary & Secondary Action Buttons */}
      <HeroActions 
        onFindDoctor={onFindDoctor}
        onBookAppointment={onBookAppointment}
      />
    </div>
  );
}
