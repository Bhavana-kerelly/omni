import React from 'react';
import { 
  ArrowRight, 
  Heart, 
  Brain, 
  Bone, 
  Activity, 
  Wind, 
  Ear, 
  Sparkles, 
  User 
} from 'lucide-react';

export default function SpecialtiesPreviewSection({ onExploreCinematic }) {
  return (
    <section className="coe-editorial-section" id="specialities">
      {/* Curved Light Background Accents */}
      <div className="coe-bg-radial-glow" aria-hidden="true" />

      <div className="coe-section-container">
        
        {/* TOP ROW GRID: 01 Heart Hero (Left) | Stack 02 Brain & 03 Bones (Right) */}
        <div className="coe-top-row-grid">
          
          {/* EDITORIAL LEFT COLUMN */}
          <div className="coe-editorial-col">
            <div className="coe-eyebrow-pill">
              <span className="eyebrow-dash-line" />
              <span>CENTERS OF EXCELLENCE</span>
            </div>

            <h2 className="coe-main-heading">
              EXPERTISE <br />
              <span className="coe-blue-text">ACROSS EVERY</span> <br />
              STAGE OF CARE
            </h2>

            <p className="coe-supporting-text">
              Our specialists combine advanced technology, deep expertise and compassionate care to deliver the best outcomes for you and your loved ones.
            </p>

            <button 
              type="button" 
              className="coe-cta-outline-btn"
              onClick={onExploreCinematic}
            >
              <span>EXPLORE ALL SPECIALTIES</span>
              <div className="arrow-circle">
                <ArrowRight size={13} />
              </div>
            </button>
          </div>

          {/* CARD 01: HEART & VASCULAR (HERO CARD) */}
          <div 
            className="coe-card coe-light-card card-heart-theme coe-heart-hero-card"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">01</span>
                <div className="coe-icon-bubble">
                  <Heart size={16} className="coe-icon-blue" />
                </div>
              </div>

              <div className="coe-card-text-block">
                <h3 className="coe-card-title-serif">Heart &amp; Vascular</h3>
                <p className="coe-card-copy-light">
                  Advanced cardiac care with innovation and expertise at every heartbeat.
                </p>
              </div>

              <div className="coe-card-bottom-cta">
                <span>EXPLORE SPECIALTY</span>
                <div className="arrow-circle-sm">
                  <ArrowRight size={12} />
                </div>
              </div>
            </div>

            {/* Right-aligned 3D Graphic Placement */}
            <div className="coe-card-right-graphic">
              <img 
                src="/images/specialties/heart-vascular.jpg" 
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop';
                }}
                alt="Heart & Vascular Care" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

          {/* STACK COLUMN: CARD 02 & CARD 03 */}
          <div className="coe-stack-col">
            
            {/* CARD 02: BRAIN & NERVOUS SYSTEM */}
            <div 
              className="coe-card coe-light-card card-brain-theme coe-stack-card"
              onClick={onExploreCinematic}
              role="button"
              tabIndex={0}
            >
              <div className="coe-card-left-content">
                <div className="coe-card-top-meta">
                  <span className="coe-num-badge">02</span>
                  <div className="coe-icon-bubble">
                    <Brain size={16} className="coe-icon-blue" />
                  </div>
                </div>

                <div className="coe-card-text-block">
                  <h3 className="coe-card-title-serif">Brain &amp; Nervous System</h3>
                  <p className="coe-card-copy-light">
                    Expert care for complex neurological conditions.
                  </p>
                </div>
              </div>

              <div className="coe-card-right-graphic stack-graphic-pos">
                <img 
                  src="/images/specialties/brain-nervous.jpg" 
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=600&auto=format&fit=crop';
                  }}
                  alt="Brain & Nervous System" 
                  className="coe-graphic-img-bright"
                />
                <div className="coe-graphic-blend-mask" />
              </div>
            </div>

            {/* CARD 03: BONES & MOVEMENT */}
            <div 
              className="coe-card coe-light-card card-bones-theme coe-stack-card"
              onClick={onExploreCinematic}
              role="button"
              tabIndex={0}
            >
              <div className="coe-card-left-content">
                <div className="coe-card-top-meta">
                  <span className="coe-num-badge">03</span>
                  <div className="coe-icon-bubble">
                    <Bone size={16} className="coe-icon-blue" />
                  </div>
                </div>

                <div className="coe-card-text-block">
                  <h3 className="coe-card-title-serif">Bones &amp; Movement</h3>
                  <p className="coe-card-copy-light">
                    Restoring mobility through advanced ortho care.
                  </p>
                </div>
              </div>

              <div className="coe-card-right-graphic stack-graphic-pos">
                <img 
                  src="/images/specialties/bones-movement.jpg" 
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop';
                  }}
                  alt="Bones & Movement Care" 
                  className="coe-graphic-img-bright"
                />
                <div className="coe-graphic-blend-mask" />
              </div>
            </div>

          </div>

        </div>

        {/* MIDDLE ROW GRID: 3 SPECIALTIES (04 Digestive | 05 Respiratory | 06 Gynecology & Women's Health) */}
        <div className="coe-mid-row-grid-three">
          
          {/* CARD 04: DIGESTIVE HEALTH (Mint Aqua Tint) */}
          <div 
            className="coe-card coe-light-card card-mint-theme coe-mid-card"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">04</span>
                <div className="coe-icon-bubble">
                  <Activity size={16} className="coe-icon-teal" />
                </div>
              </div>

              <h3 className="coe-card-title-serif">Digestive Health</h3>
              <p className="coe-card-copy-light">
                Expert care for digestive, liver &amp; pancreatic conditions.
              </p>

              <div className="coe-mid-cta">
                <span>EXPLORE</span>
                <div className="arrow-circle-xs">
                  <ArrowRight size={10} />
                </div>
              </div>
            </div>

            <div className="coe-card-right-graphic mid-graphic-pos">
              <img 
                src="/images/specialties/digestive-health.jpg" 
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=500&auto=format&fit=crop';
                }}
                alt="Digestive Health" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

          {/* CARD 05: RESPIRATORY CARE (Soft Blue Tint) */}
          <div 
            className="coe-card coe-light-card card-blue-theme coe-mid-card"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">05</span>
                <div className="coe-icon-bubble">
                  <Wind size={16} className="coe-icon-blue" />
                </div>
              </div>

              <h3 className="coe-card-title-serif">Respiratory Care</h3>
              <p className="coe-card-copy-light">
                Comprehensive care for breathing disorders &amp; sleep.
              </p>

              <div className="coe-mid-cta">
                <span>EXPLORE</span>
                <div className="arrow-circle-xs">
                  <ArrowRight size={10} />
                </div>
              </div>
            </div>

            <div className="coe-card-right-graphic mid-graphic-pos">
              <img 
                src="/images/specialties/respiratory-care.jpg" 
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=500&auto=format&fit=crop';
                }}
                alt="Respiratory Care" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

          {/* CARD 06: GYNECOLOGY & WOMEN'S HEALTH (Soft White-Blue Card) */}
          <div 
            className="coe-card coe-light-card card-heart-theme coe-mid-card"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">06</span>
                <div className="coe-icon-bubble">
                  <Sparkles size={16} className="coe-icon-blue" />
                </div>
              </div>

              <h3 className="coe-card-title-serif">Gynecology &amp; Women’s Health</h3>
              <p className="coe-card-copy-light">
                Compassionate care for every stage of womanhood.
              </p>

              <div className="coe-mid-cta">
                <span>EXPLORE SPECIALTY</span>
                <div className="arrow-circle-xs">
                  <ArrowRight size={10} />
                </div>
              </div>
            </div>

            <div className="coe-card-right-graphic mid-graphic-pos">
              <img 
                src="/images/specialties/women-health-portrait.jpg" 
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackTried) {
                    e.currentTarget.dataset.fallbackTried = 'true';
                    e.currentTarget.src = '/images/specialties/women-health.jpg';
                  } else {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=600&auto=format&fit=crop';
                  }
                }}
                alt="Gynecology & Women's Health" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: 2 SPECIALTY CARDS (07 Dermatology + 08 ENT Care) */}
        <div className="coe-bottom-two-grid">
          
          {/* CARD 07: DERMATOLOGY (Blush Pink Tint) */}
          <div 
            className="coe-card coe-light-card card-pink-theme coe-bottom-card-half"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">07</span>
                <div className="coe-icon-bubble">
                  <User size={16} className="coe-icon-pink" />
                </div>
              </div>

              <div className="coe-card-text-block">
                <h3 className="coe-card-title-serif">Dermatology</h3>
                <p className="coe-card-copy-light">
                  Medical, surgical and cosmetic solutions for healthy, radiant skin.
                </p>
              </div>

              <div className="coe-mid-cta">
                <span>EXPLORE</span>
                <div className="arrow-circle-xs">
                  <ArrowRight size={10} />
                </div>
              </div>
            </div>

            <div className="coe-card-right-graphic mid-graphic-pos">
              <img 
                src="/images/specialties/dermatology.jpg" 
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1512290900673-7002fa872320?q=80&w=500&auto=format&fit=crop';
                }}
                alt="Dermatology Care" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

          {/* CARD 08: ENT CARE (Lavender Purple Tint) */}
          <div 
            className="coe-card coe-light-card card-purple-theme coe-bottom-card-half"
            onClick={onExploreCinematic}
            role="button"
            tabIndex={0}
          >
            <div className="coe-card-left-content">
              <div className="coe-card-top-meta">
                <span className="coe-num-badge">08</span>
                <div className="coe-icon-bubble">
                  <Ear size={16} className="coe-icon-purple" />
                </div>
              </div>

              <div className="coe-card-text-block">
                <h3 className="coe-card-title-serif">ENT Care</h3>
                <p className="coe-card-copy-light">
                  Advanced treatment for ear, nose, throat &amp; hearing.
                </p>
              </div>

              <div className="coe-mid-cta">
                <span>EXPLORE</span>
                <div className="arrow-circle-xs">
                  <ArrowRight size={10} />
                </div>
              </div>
            </div>

            <div className="coe-card-right-graphic mid-graphic-pos">
              <img 
                src="/images/specialties/ent-care.jpg" 
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=500&auto=format&fit=crop';
                }}
                alt="ENT Care" 
                className="coe-graphic-img-bright"
              />
              <div className="coe-graphic-blend-mask" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
