import React, { useState } from 'react';
import { ArrowRight, Award, ShieldCheck, Users, HeartPulse, Building2, ChevronRight, X, Quote, MapPin, CheckCircle2 } from 'lucide-react';
import HomeHeader from '../components/HomePage/HomeHeader';
import HomeFooter from '../components/HomePage/HomeFooter';
import FinalCTASection from '../components/HomePage/FinalCTASection';

const MILESTONES = [
  {
    year: '2010',
    title: 'THE BEGINNING',
    location: 'Kothapet, Hyderabad',
    description: 'OMNI Hospitals begins its journey with the launch of its flagship multi-specialty facility at Kothapet, driven by a vision to make tertiary healthcare accessible, affordable, and compassionate.',
    image: '/images/specialties/heart-vascular.jpg'
  },
  {
    year: '2014',
    title: 'EXPANSION & PARTNERSHIPS',
    location: 'Telangana & Andhra Pradesh',
    description: 'Expanded network footprint under the Incor Group umbrella, establishing strategic healthcare centers across key urban centers in Hyderabad and Vizag.',
    image: '/images/specialties/bones-movement.jpg'
  },
  {
    year: '2018',
    title: 'CENTERS OF EXCELLENCE',
    location: 'UDAI OMNI & Giggles',
    description: 'Pioneered dedicated single-specialty centers including UDAI OMNI Orthopedics at Nampally and Giggles Mother & Child Care in Vizag, setting new clinical benchmarks.',
    image: '/images/specialties/brain-nervous.jpg'
  },
  {
    year: 'TODAY',
    title: 'A LEADING REGIONAL NETWORK',
    location: '6 Locations Across 2 States',
    description: 'Now operating 6 super-specialty hospitals with over 1,000 beds, 500+ doctors, and 2,000+ clinical staff dedicated to delivering patient-first medical excellence.',
    image: '/images/specialties/digestive-health.jpg'
  }
];

const VALUES = [
  {
    num: '01',
    title: 'COMPASSION',
    subtitle: 'Empathy in Every Interaction',
    desc: 'Treating every patient and family with dignity, respect, and deep human empathy. We believe healing begins with listening.'
  },
  {
    num: '02',
    title: 'INTEGRITY',
    subtitle: 'Transparent & Ethical Medicine',
    desc: 'Maintaining the highest standards of professional conduct, evidence-based medical advice, and transparent billing practices.'
  },
  {
    num: '03',
    title: 'COLLABORATION',
    subtitle: 'Multi-Disciplinary Teamwork',
    desc: 'Fostering seamless collaboration between surgeons, physicians, nurses, and diagnostics to deliver holistic patient outcomes.'
  }
];

const PHILOSOPHY_POINTS = [
  { title: 'Infection-Free Environment', desc: 'Strict ultra-clean laminar flow operating theaters and HEPA-filtered ICUs.' },
  { title: 'Qualified Nursing Staff', desc: 'Round-the-clock intensive care trained nurses ensuring compassionate bedside assistance.' },
  { title: 'Cutting-Edge Technology', desc: 'Latest 3D 4K laparoscopic suites, advanced CT, MRI, and flat-panel cath labs.' },
  { title: 'Transparent Billing', desc: 'Clear package pricing and transparent medical estimates with no hidden charges.' },
  { title: 'State-of-the-Art Infrastructure', desc: 'Ergonomically designed patient rooms, high-dependency units, and emergency bays.' },
  { title: 'Highly Experienced Doctors', desc: 'Renowned consultants and surgeons with international training and proven outcomes.' }
];

const LEADERSHIP_TEAM = [
  {
    name: 'Dr. Radha Krishna',
    title: 'Sr. Consultant & Medical Advisory Board',
    dept: 'Internal Medicine & Critical Care',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. Ved Prakash',
    title: 'Sr. Consultant & Clinical Director',
    dept: 'Cardiovascular Sciences',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. Raghava Dutt M',
    title: 'Sr. Consultant Orthopedic Surgeon',
    dept: 'Joint Replacement & Trauma',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. Udai Prakash',
    title: 'Sr. Consultant Joint Replacement Surgeon',
    dept: 'Robotic Orthopedics',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. M Goutham Reddy',
    title: 'Sr. Consultant Neurosurgeon',
    dept: 'Neurosurgery & Spine Care',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. E Venkat Ramana Reddy',
    title: 'Sr. Consultant Cardiologist',
    dept: 'Interventional Cardiology',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'
  },
  {
    name: 'Dr. Y Sandeep Reddy',
    title: 'Sr. Consultant Nephrologist',
    dept: 'Nephrology & Renal Care',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop'
  }
];

const HOSPITAL_BRANCHES = [
  {
    id: 'kothapet',
    name: 'Kothapet, Hyderabad',
    tag: 'FLAGSHIP SUPER-SPECIALTY',
    desc: 'The original home of OMNI Hospitals featuring 150+ beds, advanced ICUs, 24/7 emergency care, and comprehensive multi-disciplinary departments.',
    image: '/images/specialties/heart-vascular.jpg'
  },
  {
    id: 'kukatpally',
    name: 'Kukatpally, Hyderabad',
    tag: 'ULTRA-MODERN CARE CENTER',
    desc: 'Located in Hyderabad’s tech corridor with state-of-the-art cath labs, robotic joint surgery, neuro-critical care, and modular operation theaters.',
    image: '/images/specialties/bones-movement.jpg'
  },
  {
    id: 'nampally',
    name: 'UDAI OMNI – Nampally',
    tag: 'ORTHOPEDIC & TRAUMA CENTER',
    desc: 'Renowned specialty hospital focused on complex joint replacements, spine surgery, trauma reconstruction, and sports medicine.',
    image: '/images/specialties/brain-nervous.jpg'
  },
  {
    id: 'vizag',
    name: 'Vizag (Visakhapatnam)',
    tag: 'COASTAL ANDHRA FLAGSHIP',
    desc: 'A leading multi-specialty tertiary care hospital serving Visakhapatnam with advanced oncology, cardiology, gastroenterology, and emergency bays.',
    image: '/images/specialties/digestive-health.jpg'
  },
  {
    id: 'giggles',
    name: 'Giggles by OMNI – Vizag',
    tag: 'MOTHER & CHILD CARE',
    desc: 'Dedicated specialized hospital providing world-class pediatric ICUs (NICU/PICU), high-risk maternity care, and fertility solutions.',
    image: '/images/specialties/women-health-portrait.jpg'
  },
  {
    id: 'kurnool',
    name: 'Kurnool',
    tag: 'RAYALASEEMA CARE HUB',
    desc: 'Comprehensive multi-specialty healthcare center delivering 24/7 critical care, pulmonology, cardiology, and surgical services.',
    image: '/images/specialties/respiratory-care.jpg'
  }
];

export default function AboutPage({ onNavigate }) {
  const [activeBranch, setActiveBranch] = useState(HOSPITAL_BRANCHES[0]);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [showChairmanModal, setShowChairmanModal] = useState(false);

  return (
    <div className="omni-about-page-wrapper">
      {/* Header Navbar */}
      <HomeHeader currentView="about" onNavigate={onNavigate} />

      <main className="about-page-main">

        {/* SECTION 01 — CINEMATIC HERO */}
        <section className="about-hero-section">
          <div className="about-hero-bg">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1600&auto=format&fit=crop" 
              alt="OMNI Hospital Architecture" 
              className="about-hero-bg-img"
            />
            <div className="about-hero-overlay" />
          </div>

          <div className="about-hero-container">
            <div className="hero-eyebrow">
              <span className="eyebrow-dash" />
              <span>ABOUT OMNI HOSPITALS</span>
            </div>
            
            <h1 className="about-hero-title">
              HEALTHCARE, <br />
              <span className="title-blue-highlight">BUILT AROUND PEOPLE.</span>
            </h1>

            <p className="about-hero-subtitle">
              A multi-specialty healthcare network built on clinical excellence, compassion, and trust. Part of the Incor Group, delivering world-class medical outcomes across Telangana and Andhra Pradesh.
            </p>

            <div className="hero-scroll-prompt">
              <span className="scroll-text">SCROLL TO EXPLORE STORY</span>
              <div className="scroll-arrow-line" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* SECTION 02 — WHO WE ARE */}
        <section className="who-we-are-section">
          <div className="who-container">
            <div className="who-grid">
              
              <div className="who-left-col">
                <span className="section-eyebrow-tag">WHO WE ARE</span>
                <h2 className="who-main-title">
                  MORE THAN A HOSPITAL. <br />
                  <span className="accent-text">A HEALTHCARE PARTNER.</span>
                </h2>
              </div>

              <div className="who-right-col">
                <p className="who-lead-paragraph">
                  Established in 2010, OMNI Hospitals has evolved into a premier multi-specialty healthcare provider in South India. As an integral component of the <strong>Incor Group</strong>, we blend advanced medical technology with personalized patient care.
                </p>
                <p className="who-body-paragraph">
                  Our network was built on a single founding premise: that high-end tertiary healthcare should be transparent, accessible, and delivered with genuine human empathy. Today, across 6 state-of-the-art facilities, our multidisciplinary teams serve thousands of families every month.
                </p>

                <div className="who-stats-inline">
                  <div className="inline-stat-item">
                    <span className="stat-num">2010</span>
                    <span className="stat-lbl">Year Founded</span>
                  </div>
                  <div className="inline-stat-item">
                    <span className="stat-num">INCOR</span>
                    <span className="stat-lbl">Group Network</span>
                  </div>
                  <div className="inline-stat-item">
                    <span className="stat-num">2 States</span>
                    <span className="stat-lbl">Telangana & AP</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Overlapping Visual Composition */}
            <div className="who-visual-composition">
              <div className="main-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop" 
                  alt="OMNI Medical Care Facility" 
                  className="composition-main-img"
                />
              </div>
              <div className="secondary-image-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=800&auto=format&fit=crop" 
                  alt="OMNI Doctor Specialist" 
                  className="composition-sec-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04 — OMNI TODAY (STATISTICS) */}
        <section className="omni-today-stats-section">
          <div className="stats-container">
            <div className="editorial-stats-grid">
              <div className="stat-card">
                <span className="stat-big-number">500+</span>
                <span className="stat-card-title">EXPERIENCED DOCTORS</span>
                <p className="stat-card-sub">Renowned specialists across 30+ medical domains</p>
              </div>

              <div className="stat-card">
                <span className="stat-big-number">1,000+</span>
                <span className="stat-card-title">BED CAPACITY</span>
                <p className="stat-card-sub">Including high-dependency ICUs & emergency bays</p>
              </div>

              <div className="stat-card">
                <span className="stat-big-number">2,000+</span>
                <span className="stat-card-title">HEALTHCARE STAFF</span>
                <p className="stat-card-sub">Dedicated clinical, nursing, & support staff</p>
              </div>

              <div className="stat-card">
                <span className="stat-big-number">6</span>
                <span className="stat-card-title">HOSPITAL LOCATIONS</span>
                <p className="stat-card-sub">Across Hyderabad, Vizag, and Kurnool</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05 — WHAT WE STAND FOR */}
        <section className="what-we-stand-for-section">
          <div className="values-container">
            <div className="section-header-center">
              <span className="section-eyebrow-tag">OUR CORE ETHOS</span>
              <h2 className="section-display-title">WHAT WE STAND FOR</h2>
            </div>

            <div className="values-vertical-panels">
              {VALUES.map((val) => (
                <div key={val.num} className="value-panel">
                  <div className="panel-num">{val.num}</div>
                  <div className="panel-content">
                    <h3 className="panel-title">{val.title}</h3>
                    <h4 className="panel-subtitle">{val.subtitle}</h4>
                    <p className="panel-desc">{val.desc}</p>
                  </div>
                  <div className="panel-accent-line" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 06 — VISION + MISSION */}
        <section className="vision-mission-section">
          <div className="vision-mission-container">
            <div className="split-editorial-grid">
              
              <div className="vision-card">
                <span className="split-tag">OUR VISION</span>
                <h3 className="split-quote">
                  "To build a healthcare institution that provides best-in-class treatment at an affordable price, with empathy and compassion."
                </h3>
                <div className="quote-author-line">
                  <span>OMNI HOSPITALS FOUNDING VISION</span>
                </div>
              </div>

              <div className="mission-card">
                <span className="split-tag">OUR MISSION</span>
                <h3 className="split-heading">PATIENT-FIRST CLINICAL EXCELLENCE</h3>
                <ul className="mission-points-list">
                  <li>
                    <CheckCircle2 size={18} className="point-icon" />
                    <span>Deliver tertiary healthcare with strict international safety protocols.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} className="point-icon" />
                    <span>Equip our surgeons with cutting-edge robotic & diagnostic technology.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} className="point-icon" />
                    <span>Maintain transparent, ethical, and patient-friendly medical practices.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} className="point-icon" />
                    <span>Ensure 24/7 rapid-response emergency and trauma interventions.</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 08 — EXECUTIVE LEADERSHIP */}
        <section className="executive-leadership-section">
          <div className="leadership-container">
            <div className="section-header-compact">
              <span className="section-eyebrow-tag">GOVERNANCE & STEWARDSHIP</span>
              <h2 className="section-display-title">EXECUTIVE LEADERSHIP</h2>
              <p className="section-subtitle-text">The leaders shaping the future of OMNI Hospitals.</p>
            </div>

            <div className="executive-split-wrapper">
              
              {/* Chairman Card */}
              <div className="executive-card">
                <div className="exec-img-box">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" 
                    alt="Suryanarayana Reddy Pulagam - Chairman" 
                    className="exec-img"
                  />
                </div>
                <div className="exec-details">
                  <span className="exec-role-tag">CHAIRMAN & MANAGING DIRECTOR</span>
                  <h3 className="exec-name">Suryanarayana Reddy Pulagam</h3>
                  <p className="exec-excerpt">
                    "At OMNI Hospitals, our mission has always been simple yet profound: to create a healthcare ecosystem where patient trust, clinical quality, and affordability converge seamlessly."
                  </p>
                  <button 
                    type="button" 
                    className="exec-read-btn"
                    onClick={() => setShowChairmanModal(true)}
                  >
                    <span>READ CHAIRMAN MESSAGE →</span>
                  </button>
                </div>
              </div>

              {/* CEO Card */}
              <div className="executive-card">
                <div className="exec-img-box">
                  <img 
                    src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop" 
                    alt="Dr. Durgesh Shiva - CEO" 
                    className="exec-img"
                  />
                </div>
                <div className="exec-details">
                  <span className="exec-role-tag">CHIEF EXECUTIVE OFFICER</span>
                  <h3 className="exec-name">Dr. Durgesh Shiva</h3>
                  <p className="exec-excerpt">
                    "Leading OMNI Hospitals into the era of precision medicine, robotic surgeries, and patient-centric care pathways across all our 6 super-specialty units."
                  </p>
                  <button 
                    type="button" 
                    className="exec-read-btn"
                    onClick={() => onNavigate && onNavigate('doctors')}
                  >
                    <span>EXPLORE CLINICAL FACULTY →</span>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 09 — MEDICAL ADVISORY BOARD & LEADERSHIP CAROUSEL */}
        <section className="leadership-carousel-section">
          <div className="carousel-container">
            <div className="section-header-compact">
              <span className="section-eyebrow-tag">CLINICAL DIRECTORS</span>
              <h2 className="section-display-title">MEDICAL ADVISORY BOARD</h2>
            </div>

            <div className="leadership-cards-scroll-track">
              {LEADERSHIP_TEAM.map((member, idx) => (
                <div key={idx} className="leader-card">
                  <div className="leader-img-box">
                    <img src={member.image} alt={member.name} className="leader-img" />
                  </div>
                  <div className="leader-info">
                    <span className="leader-dept">{member.dept}</span>
                    <h3 className="leader-name">{member.name}</h3>
                    <p className="leader-title">{member.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11 — HUMAN SIDE OF OMNI */}
        <section className="human-side-section">
          <div className="human-bg-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop" 
              alt="OMNI Doctor Caring for Patient" 
              className="human-bg-img"
            />
            <div className="human-overlay" />
          </div>

          <div className="human-content-container">
            <span className="human-tag">PATIENT-FIRST EMBRACE</span>
            <h2 className="human-title">HEALTHCARE IS PERSONAL.</h2>
            <p className="human-desc">
              Behind every bed, every scan, and every operation lies a human story. At OMNI Hospitals, our physicians, nurses, and care teams measure success not just in clinical benchmarks, but in the trust, comfort, and peace of mind we bring to every family.
            </p>
          </div>
        </section>

        {/* SECTION — YOUR HEALTH. YOUR OMNI. */}
        <FinalCTASection onBookAppointment={() => onNavigate && onNavigate('doctors')} />

      </main>

      {/* CHAIRMAN MESSAGE MODAL */}
      {showChairmanModal && (
        <div className="modal-backdrop" onClick={() => setShowChairmanModal(false)}>
          <div className="modal-card-box" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="modal-close"
              onClick={() => setShowChairmanModal(false)}
            >
              <X size={20} />
            </button>

            <span className="modal-tag">CHAIRMAN'S MESSAGE</span>
            <h3 className="modal-heading">Suryanarayana Reddy Pulagam</h3>
            <span className="modal-sub">Chairman & Managing Director, OMNI Hospitals (Incor Group)</span>

            <div className="modal-body-text">
              <p>
                "Welcome to OMNI Hospitals. Since our inception in 2010, we have been driven by a singular mission: to provide world-class tertiary medical care that is compassionate, ethical, and accessible to all sections of society."
              </p>
              <p>
                "Healthcare is evolving rapidly with advancements in minimally invasive surgeries, robotic interventions, and digital diagnostics. At OMNI, we continue to invest heavily in state-of-the-art medical technology while preserving the sacred human touch that defines healing."
              </p>
              <p>
                "We thank our patients for placing their trust in OMNI Hospitals across Telangana and Andhra Pradesh. Our promise is to continue striving for clinical excellence every single day."
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <HomeFooter onNavigate={onNavigate} />
    </div>
  );
}
