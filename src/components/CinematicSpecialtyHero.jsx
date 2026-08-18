import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SPECIALTIES = [
  {
    id: 'cardiology',
    number: '01',
    num: '01 / 05',
    eyebrow: 'CARDIOVASCULAR CARE',
    name: 'Heart & Vascular',
    title: 'HEART & VASCULAR',
    subtitle: 'Advanced Cardiovascular & Interventional Care',
    description: 'Comprehensive cardiac care combining experienced cardiologists, advanced diagnostics, interventional cardiology, and complex cardiac procedures.',
    cta: 'EXPLORE CARDIOLOGY',
    video: '/videos/cardiology.mp4'
  },
  {
    id: 'neurology',
    number: '02',
    num: '02 / 05',
    eyebrow: 'NEUROLOGICAL CARE',
    name: 'Brain & Nervous System',
    title: 'BRAIN & NERVOUS SYSTEM',
    subtitle: 'Precision Neurology & Neurosurgery',
    description: 'Specialized diagnosis and treatment for complex brain, spine, stroke, and neurovascular conditions with 24/7 emergency neuro care.',
    cta: 'EXPLORE NEUROLOGY',
    video: '/videos/neurology.mp4'
  },
  {
    id: 'orthopedics',
    number: '03',
    num: '03 / 05',
    eyebrow: 'ORTHOPEDIC CARE',
    name: 'Bones & Movement',
    title: 'BONES & MOVEMENT',
    subtitle: 'Advanced Joint Replacement & Spine Care',
    description: 'Restoring mobility and performance through robotic joint replacements, complex fracture reconstruction, and minimally invasive spine interventions.',
    cta: 'EXPLORE ORTHOPEDICS',
    video: '/videos/orthopedics.mp4'
  },
  {
    id: 'gastroenterology',
    number: '04',
    num: '04 / 05',
    eyebrow: 'GASTROINTESTINAL CARE',
    name: 'Digestive Health',
    title: 'DIGESTIVE HEALTH',
    subtitle: 'Advanced Gastro & Hepatology Care',
    description: 'Comprehensive medical and surgical gastroenterology focused on liver disorders, advanced endoscopies, and digestive oncology.',
    cta: 'EXPLORE GASTROENTEROLOGY',
    video: '/videos/gastroenterology.mp4'
  },
  {
    id: 'pulmonology',
    number: '05',
    num: '05 / 05',
    eyebrow: 'RESPIRATORY CARE',
    name: 'Respiratory Care',
    title: 'RESPIRATORY CARE',
    subtitle: 'Advanced Pulmonary & Critical Care',
    description: 'State-of-the-art respiratory care for complex pulmonary diseases, asthma, sleep disorders, and high-dependency ICU support.',
    cta: 'EXPLORE PULMONOLOGY',
    video: '/videos/pulmonology.mp4'
  }
];

export default function CinematicSpecialtyHero() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const videoRefs = useRef([]);
  const textRefs = useRef([]);
  const navRefs = useRef([]);
  const indicatorLineRef = useRef(null);
  const scrollTriggerInstance = useRef(null);

  useEffect(() => {
    // 1. Play first video on mount
    const firstVid = videoRefs.current[0];
    if (firstVid) {
      firstVid.muted = true;
      firstVid.playsInline = true;
      firstVid.play().catch(() => {});
    }

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Create GSAP ScrollTrigger timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=400%', // 400% scroll distance for 5 scenes
          pin: pinRef.current,
          pinSpacing: true,
          scrub: 0.6, // Smooth 0.6s scrub lag
          onUpdate: (self) => {
            const activeIdx = Math.min(4, Math.floor(self.progress * 4.99));
            videoRefs.current.forEach((vid, idx) => {
              if (!vid) return;
              if (idx === activeIdx) {
                if (vid.paused) vid.play().catch(() => {});
              } else {
                if (!vid.paused) vid.pause();
              }
            });
          }
        }
      });

      scrollTriggerInstance.current = tl.scrollTrigger;

      // Initial element state configuration
      SPECIALTIES.forEach((_, idx) => {
        if (idx === 0) {
          gsap.set(videoRefs.current[0], { opacity: 1, scale: 1 });
          gsap.set(textRefs.current[0], { opacity: 1, y: 0, pointerEvents: 'auto' });
          if (navRefs.current[0]) navRefs.current[0].classList.add('active');
        } else {
          gsap.set(videoRefs.current[idx], { opacity: 0, scale: 1.04 });
          gsap.set(textRefs.current[idx], { opacity: 0, y: 20, pointerEvents: 'none' });
          if (navRefs.current[idx]) navRefs.current[idx].classList.add('inactive');
        }
      });

      // Calculate nav item vertical spacing
      const getNavItemSpacing = () => {
        if (navRefs.current[0] && navRefs.current[1]) {
          return navRefs.current[1].offsetTop - navRefs.current[0].offsetTop;
        }
        return 40;
      };

      // Build 4 step transitions on the GSAP timeline
      const totalSteps = SPECIALTIES.length - 1;
      for (let k = 0; k < totalSteps; k++) {
        const label = `step_${k}`;

        // Crossfade Videos
        tl.to(videoRefs.current[k], {
          opacity: 0,
          scale: 1.04,
          duration: 1,
          ease: 'power2.inOut'
        }, label)
        .to(videoRefs.current[k + 1], {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.inOut'
        }, label);

        // Crossfade Text Info Panels
        tl.to(textRefs.current[k], {
          opacity: 0,
          y: -20,
          pointerEvents: 'none',
          duration: 0.8,
          ease: 'power2.inOut'
        }, label)
        .to(textRefs.current[k + 1], {
          opacity: 1,
          y: 0,
          pointerEvents: 'auto',
          duration: 0.8,
          ease: 'power2.inOut'
        }, label);

        // Nav Items & Active Line Position
        const navSpacing = getNavItemSpacing();
        tl.to(navRefs.current[k], {
          opacity: 0.3,
          duration: 0.8,
          onStart: () => {
            if (navRefs.current[k]) {
              navRefs.current[k].classList.remove('active');
              navRefs.current[k].classList.add('inactive');
            }
          }
        }, label)
        .to(navRefs.current[k + 1], {
          opacity: 1,
          duration: 0.8,
          onStart: () => {
            if (navRefs.current[k + 1]) {
              navRefs.current[k + 1].classList.add('active');
              navRefs.current[k + 1].classList.remove('inactive');
            }
          }
        }, label);

        if (indicatorLineRef.current) {
          tl.to(indicatorLineRef.current, {
            y: (k + 1) * navSpacing,
            duration: 1,
            ease: 'power2.inOut'
          }, label);
        }
      }

    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const handleNavClick = (idx) => {
    const st = scrollTriggerInstance.current;
    if (!st) return;

    const targetProgress = idx / (SPECIALTIES.length - 1);
    const targetY = st.start + targetProgress * (st.end - st.start);

    window.scrollTo({
      top: targetY,
      behavior: 'smooth'
    });
  };

  return (
    <section ref={sectionRef} className="specialties-scroll-section" id="specialities">
      
      {/* GSAP PINNED VIEWPORT */}
      <div ref={pinRef} className="specialties-pin">
        
        {/* LAYER 0: 5 FULLSCREEN STACKED VIDEO ELEMENTS */}
        <div className="specialty-video-layer">
          {SPECIALTIES.map((spec, index) => (
            <video
              key={spec.id}
              ref={(el) => (videoRefs.current[index] = el)}
              src={spec.video}
              className="specialty-video-item"
              autoPlay={index === 0}
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={`${spec.name} cinematic video`}
            />
          ))}
        </div>

        {/* CINEMATIC OVERLAYS & GRADIENTS */}
        <div className="text-readability-overlay" />
        <div className="dark-gradient-overlay" />
        <div className="vignette-frame" />

        {/* TOP-LEFT BRANDING */}
        <div className="top-left-brand">
          <span className="brand-title">OMNI HOSPITALS</span>
          <span className="brand-subtitle">CENTERS OF EXCELLENCE</span>
        </div>

        {/* LAYER 2: 5 SPECIALTY INFORMATION PANELS */}
        <div className="specialty-content-wrapper">
          {SPECIALTIES.map((spec, index) => (
            <div
              key={spec.id}
              ref={(el) => (textRefs.current[index] = el)}
              className="specialty-info-card"
            >
              <div className="specialty-counter" aria-label={`Specialty ${spec.number} of 05`}>
                {spec.num}
              </div>

              <span className="specialty-eyebrow">{spec.eyebrow}</span>
              
              <h1 className="specialty-title">{spec.title}</h1>
              
              <h2 className="specialty-subtitle">{spec.subtitle}</h2>
              
              <p className="specialty-description">{spec.description}</p>
              
              <a
                href={`#explore-${spec.id}`}
                className="specialty-cta-btn"
                onClick={(e) => {
                  e.preventDefault();
                  const targetEl = document.getElementById('explore-cardiology');
                  if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                aria-label={`Explore ${spec.name}`}
              >
                <span>{spec.cta}</span>
                <span className="cta-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>

        {/* LAYER 3: RIGHT VERTICAL PROGRESS NAVIGATION */}
        <nav className="specialty-progress-nav" aria-label="Specialties Menu">
          <ul className="specialty-progress-list" style={{ position: 'relative' }}>
            <div ref={indicatorLineRef} className="nav-active-line" aria-hidden="true" />
            {SPECIALTIES.map((spec, index) => (
              <li
                key={spec.id}
                ref={(el) => (navRefs.current[index] = el)}
                className={`specialty-progress-item ${index === 0 ? 'active' : 'inactive'}`}
                onClick={() => handleNavClick(index)}
              >
                <span className="nav-number">{spec.number}</span>
                <span className="nav-label">{spec.name}</span>
              </li>
            ))}
          </ul>
        </nav>

        {/* BOTTOM SCROLL PROMPT */}
        <div className="scroll-indicator">
          <span className="scroll-text">SCROLL TO EXPLORE</span>
          <div className="scroll-line-container" aria-hidden="true">
            <div className="scroll-line" />
          </div>
        </div>

      </div>
    </section>
  );
}
