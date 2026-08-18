import React from 'react';
import { MapPin } from 'lucide-react';

// FEATURED DOCTORS COMBINED DIRECTLY FROM GOOGLE SHEETS 1 & 2
// Sheet 1: OMNI Kukatpally Branch
// Sheet 2: OMNI Vizag Branch
const FEATURED_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Ateeq Ur Rahman',
    specialty: 'CARDIOLOGY',
    designation: 'Consultant – Interventional Cardiologist',
    qualifications: 'MBBS, DNB (General Medicine), DrNB (Cardiology)',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-2',
    name: 'Dr. P S S Subramanyam',
    specialty: 'CARDIOLOGY',
    designation: 'Sr. Consultant – Cardiologist',
    qualifications: 'MBBS, MD, DM',
    branch: 'OMNI Vizag',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-3',
    name: 'Dr. Ranjith Nellore Mahesh',
    specialty: 'ORTHOPAEDICS',
    designation: 'Consultant – Orthopaedic Surgeon',
    qualifications: 'MBBS, MS (Ortho), FIPO, FIJR, FIRKR',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-4',
    name: 'Dr. B Mohan Kalyan Phani Teja',
    specialty: 'ORTHOPAEDICS',
    designation: 'Consultant – Orthopedic Surgeon',
    qualifications: 'MBBS, DNB',
    branch: 'OMNI Vizag',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-5',
    name: 'Dr. Neehar Potluri',
    specialty: 'NEUROLOGY',
    designation: 'Senior Consultant – Neurologist',
    qualifications: 'MBBS, MD (General Medicine), DM (Neurology)',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-6',
    name: 'Dr. J Naga Srinivasulu',
    specialty: 'NEPHROLOGY',
    designation: 'Consultant – Nephrologist',
    qualifications: 'MBBS, MD, DM',
    branch: 'OMNI Vizag',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-7',
    name: 'Dr. Padmaja Subrahmanyam',
    specialty: 'OBSTETRICS & GYNAECOLOGY',
    designation: 'Consultant – Gynaecologist & Obstetrician',
    qualifications: 'MBBS, DGO (MRCOG)',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1594824813566-78a933758f46?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-8',
    name: 'Dr. Nellimarla Sridevi',
    specialty: 'GYNECOLOGY (IVF-OBG)',
    designation: 'Consultant – IVF Specialist (OBG)',
    qualifications: 'MBBS, DNB, DRM',
    branch: 'OMNI Vizag',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-9',
    name: 'Dr. Tagore Mohan Grandhi',
    specialty: 'GASTROINTESTINAL SURGERY',
    designation: 'Consultant – GI, Bariatric & Minimal Access Surgeon',
    qualifications: 'MBBS, MS, FRCS (UK), DLS (France)',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'doc-10',
    name: 'Dr. Ravinder Reddy',
    specialty: 'UROLOGY',
    designation: 'Senior Consultant – Urologist',
    qualifications: 'MBBS, MS, MCh',
    branch: 'OMNI Kukatpally',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop'
  }
];

// Duplicate doctors list for seamless 360-degree infinite continuous loop
const INFINITE_DOCTORS = [...FEATURED_DOCTORS, ...FEATURED_DOCTORS];

export default function DoctorSearchSection({ onBookDoctor }) {
  return (
    <section className="specialists-editorial-section" id="doctors">
      {/* Background Ambient Glow Accent */}
      <div className="specialists-bg-glow" aria-hidden="true" />

      <div className="specialists-section-container">
        {/* Section Header */}
        <div className="specialists-header-row">
          <div className="specialists-header-left">
            <div className="specialists-eyebrow">
              <span className="eyebrow-dash" />
              <span>OUR SPECIALISTS</span>
            </div>
            <h2 className="specialists-main-title">
              THE PEOPLE <br />
              <span className="title-blue-accent">BEHIND THE CARE.</span>
            </h2>
            <p className="specialists-subtitle">
              "Meet the specialists across OMNI Hospitals, bringing experience, expertise and patient-first care closer to every patient."
            </p>
          </div>

          <div className="specialists-header-right">
            <button 
              type="button" 
              className="view-all-doctors-btn"
              onClick={() => {
                const el = document.getElementById('doctors');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>VIEW ALL DOCTORS →</span>
            </button>
          </div>
        </div>

        {/* Continuous Infinite Marquee Scroll Wrapper */}
        <div className="specialists-infinite-wrapper">
          <div className="specialists-infinite-track">
            {INFINITE_DOCTORS.map((doc, idx) => (
              <div key={`${doc.id}-${idx}`} className="specialist-card-item">
                <div className="specialist-card-inner">
                  
                  {/* Doctor Portrait Image Container */}
                  <div className="specialist-image-container">
                    <img 
                      src={doc.image} 
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop';
                      }}
                      alt={doc.name} 
                      className="specialist-portrait-img" 
                      loading="lazy" 
                    />
                    
                    {/* Hover Dark Overlay */}
                    <div className="specialist-hover-gradient">
                      <button 
                        type="button" 
                        className="specialist-quick-view-btn"
                        onClick={() => onBookDoctor && onBookDoctor(doc)}
                      >
                        <span>VIEW PROFILE →</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Meta Content */}
                  <div className="specialist-card-body">
                    <span className="specialist-dept-tag">{doc.specialty}</span>
                    <h3 className="specialist-doc-name">{doc.name}</h3>
                    <p className="specialist-doc-desig">{doc.designation}</p>
                    
                    <div className="specialist-branch-row">
                      <MapPin size={12} className="branch-pin-icon" />
                      <span>{doc.branch}</span>
                    </div>

                    <button 
                      type="button" 
                      className="specialist-book-cta-btn"
                      onClick={() => onBookDoctor && onBookDoctor(doc)}
                    >
                      <span>BOOK APPOINTMENT →</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
