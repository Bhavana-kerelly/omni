import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Award, ShieldCheck, Users, HeartPulse, Building2, ChevronRight, X, Quote, MapPin, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HomeHeader from '../components/HomePage/HomeHeader';
import HomeFooter from '../components/HomePage/HomeFooter';
import FinalCTASection from '../components/HomePage/FinalCTASection';

// Register GSAP ScrollTrigger plugin safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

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

export default function AboutPage({ onNavigate }) {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [showChairmanModal, setShowChairmanModal] = useState(false);

  // References for Section 02 GSAP Timeline
  const journeySectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const milestoneTextRef = useRef(null);
  const imageContainerRef = useRef(null);

  useEffect(() => {
    // Only set up scroll pinning on desktop (> 991px)
    const isDesktop = window.innerWidth > 991;
    if (!isDesktop || !journeySectionRef.current) return;

    const ctx = gsap.context(() => {
      const totalSteps = MILESTONES.length;

      ScrollTrigger.create({
        trigger: journeySectionRef.current,
        start: 'top top',
        end: `+=${totalSteps * 100}%`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          // Progress bar height percentage
          if (progressLineRef.current) {
            gsap.to(progressLineRef.current, {
              height: `${self.progress * 100}%`,
              duration: 0.1,
              ease: 'none'
            });
          }

          // Calculate current milestone index
          const step = Math.min(
            Math.floor(self.progress * totalSteps),
            totalSteps - 1
          );

          setActiveMilestone((prev) => {
            if (prev !== step) {
              // Animate image crossfade & subtle zoom transition
              if (imageContainerRef.current) {
                const imgs = imageContainerRef.current.querySelectorAll('.omni-journey-img');
                imgs.forEach((img, idx) => {
                  if (idx === step) {
                    gsap.to(img, {
                      opacity: 1,
                      scale: 1,
                      duration: 0.8,
                      ease: 'power2.out'
                    });
                  } else {
                    gsap.to(img, {
                      opacity: 0,
                      scale: 1.05,
                      duration: 0.8,
                      ease: 'power2.out'
                    });
                  }
                });
              }

              // Animate text reveal transition
              if (milestoneTextRef.current) {
                gsap.fromTo(
                  milestoneTextRef.current,
                  { opacity: 0, y: 20 },
                  { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
                );
              }

              return step;
            }
            return prev;
          });
        }
      });
    }, journeySectionRef);

    return () => ctx.revert();
  }, []);

  const currentData = MILESTONES[activeMilestone];

  return (
    <div className="omni-about-page-wrapper">
      <HomeHeader currentView="about" onNavigate={onNavigate} />

      <main className="about-page-main">

        {/* SECTION 01 — CINEMATIC HERO */}
        <section className="about-hero-section">
          <div className="about-hero-bg">
            <video
              className="about-hero-bg-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/images/omni-hero-poster.jpg"
            >
              <source src="/videos/omni-about-hero.mp4" type="video/mp4" />
            </video>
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

        {/* SECTION 02 — REDESIGNED CINEMATIC OMNI JOURNEY */}
        <section className="omni-journey-section" ref={journeySectionRef}>
          <div className="omni-journey-container">
            
            {/* Desktop Split Experience */}
            <div className="omni-journey-desktop">
              
              {/* Left Column: Fixed Identity & Overview */}
              <div className="omni-journey-left">
                <div className="journey-identity-block">
                  <span className="section-eyebrow-tag">WHO WE ARE</span>
                  <h2 className="who-main-title">
                    MORE THAN A HOSPITAL. <br />
                    <span className="accent-text">A HEALTHCARE PARTNER.</span>
                  </h2>
                  <p className="who-lead-paragraph">
                    Established in 2010, OMNI Hospitals has evolved into a premier multi-specialty healthcare provider in South India. As an integral component of the <strong>Incor Group</strong>, we blend advanced medical technology with personalized patient care.
                  </p>
                  <p className="who-body-paragraph">
                    Our network was built on a single founding premise: that high-end tertiary healthcare should be transparent, accessible, and delivered with genuine human empathy.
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

              {/* Center Column: Interactive Timeline Line */}
              <div className="omni-journey-timeline">
                <div className="timeline-track">
                  <div className="timeline-progress-bar" ref={progressLineRef} />
                </div>
                <div className="timeline-nodes">
                  {MILESTONES.map((m, idx) => (
                    <button
                      key={m.year}
                      type="button"
                      className={`timeline-node-item ${idx === activeMilestone ? 'active' : ''}`}
                      onClick={() => setActiveMilestone(idx)}
                    >
                      <span className="node-year">{m.year}</span>
                      <span className="node-dot" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Column: Dynamic Cinematic Viewport */}
              <div className="omni-journey-right">
                <div className="cinematic-viewport">
                  {/* Image Stack */}
                  <div className="cinematic-image-stack" ref={imageContainerRef}>
                    {MILESTONES.map((m, idx) => (
                      <img
                        key={m.year}
                        src={m.image}
                        alt={m.title}
                        className={`omni-journey-img ${idx === activeMilestone ? 'active' : ''}`}
                      />
                    ))}
                    <div className="viewport-overlay" />
                  </div>

                  {/* Active Content overlay */}
                  <div className="cinematic-content-card" ref={milestoneTextRef}>
                    <div className="milestone-badge">
                      <span className="badge-year">{currentData.year}</span>
                      <span className="badge-sep">•</span>
                      <span className="badge-loc">{currentData.location}</span>
                    </div>
                    <h3 className="milestone-title">{currentData.title}</h3>
                    <p className="milestone-desc">{currentData.description}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Mobile Fallback: Vertical Storytelling Flow */}
            <div className="omni-journey-mobile">
              <div className="mobile-intro">
                <span className="section-eyebrow-tag">WHO WE ARE</span>
                <h2 className="who-main-title">
                  MORE THAN A HOSPITAL. <br />
                  <span className="accent-text">A HEALTHCARE PARTNER.</span>
                </h2>
                <p className="who-lead-paragraph">
                  Established in 2010, OMNI Hospitals has evolved into a premier multi-specialty healthcare provider in South India. As an integral component of the <strong>Incor Group</strong>, we blend advanced medical technology with personalized patient care.
                </p>
              </div>

              <div className="mobile-milestone-list">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="mobile-milestone-card">
                    <div className="mobile-card-image-box">
                      <img src={m.image} alt={m.title} className="mobile-card-img" />
                      <div className="mobile-year-tag">{m.year}</div>
                    </div>
                    <div className="mobile-card-body">
                      <span className="mobile-loc">{m.location}</span>
                      <h3 className="mobile-title">{m.title}</h3>
                      <p className="mobile-desc">{m.description}</p>
                    </div>
                  </div>
                ))}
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

        {/* SECTION 09 — MEDICAL ADVISORY BOARD */}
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

        {/* SECTION — FINAL CTA */}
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