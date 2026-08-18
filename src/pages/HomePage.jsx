import React from 'react';
import HomeHeader from '../components/HomePage/HomeHeader';
import HomeHero from '../components/HomePage/HomeHero';
import OurStorySection from '../components/HomePage/OurStorySection';
import SpecialtiesPreviewSection from '../components/HomePage/SpecialtiesPreviewSection';
import TechnologySection from '../components/HomePage/TechnologySection';
import DoctorSearchSection from '../components/HomePage/DoctorSearchSection';
import MedicalInsightsSection from '../components/HomePage/MedicalInsightsSection';
import FinalCTASection from '../components/HomePage/FinalCTASection';
import HomeFooter from '../components/HomePage/HomeFooter';

export default function HomePage({ onNavigate }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="omni-homepage-wrapper">
      {/* Main Luxury Header */}
      <HomeHeader 
        currentView="home" 
        onNavigate={onNavigate} 
      />

      {/* Main Content Flow */}
      <main className="homepage-main">
        {/* 1. Cinematic Hero Section */}
        <HomeHero 
          onFindDoctor={() => scrollToSection('doctors')}
          onBookAppointment={() => scrollToSection('doctors')}
          onExploreSpecialties={() => onNavigate && onNavigate('specialities')}
        />

        {/* 2. Our Story / Why OMNI Editorial Section */}
        <OurStorySection 
          onExploreStory={() => {
            const el = document.getElementById('specialities') || document.getElementById('our-story');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Specialties Preview Category Explorer */}
        <SpecialtiesPreviewSection 
          onExploreCinematic={() => onNavigate && onNavigate('specialities')}
        />

        {/* 4. Precision Technology Explorer */}
        <TechnologySection />

        {/* 5. Doctor Search & Faculty Suite */}
        <DoctorSearchSection 
          onBookDoctor={() => scrollToSection('doctors')}
        />

        {/* 6. Medical Knowledge Insights Platform */}
        <MedicalInsightsSection />

        {/* 12. Final Bright Conversion Section */}
        <FinalCTASection 
          onFindDoctor={() => scrollToSection('doctors')}
          onBookAppointment={() => scrollToSection('doctors')}
        />
      </main>

      {/* Light Multi-Column Footer */}
      <HomeFooter onNavigate={onNavigate} />
    </div>
  );
}
