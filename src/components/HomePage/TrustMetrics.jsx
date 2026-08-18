import React from 'react';
import { ShieldCheck, HeartPulse, Users, Building2, Heart } from 'lucide-react';

export default function TrustMetrics() {
  const METRICS = [
    {
      num: '01',
      icon: ShieldCheck,
      val: 'NABH & NABL',
      lbl: 'Accredited Quality'
    },
    {
      num: '02',
      icon: HeartPulse,
      val: '250,000+',
      lbl: 'Patients Served Yearly'
    },
    {
      num: '03',
      icon: Users,
      val: '50+',
      lbl: 'Expert Specialists'
    },
    {
      num: '04',
      icon: Building2,
      val: '5+',
      lbl: 'Advanced Centres'
    }
  ];

  return (
    <div className="hero-trust-wrapper">
      {/* Floating Glass Statistics Panel */}
      <div className="hero-trust-glass-panel">
        {METRICS.map((metric, idx) => {
          const Icon = metric.icon;
          return (
            <React.Fragment key={metric.num}>
              <div className="trust-stat-box">
                <div className="stat-icon-wrapper">
                  <Icon size={20} className="stat-lucide-icon" />
                </div>
                <div className="stat-text-meta">
                  <span className="stat-num-val">{metric.val}</span>
                  <span className="stat-lbl-text">{metric.lbl}</span>
                </div>
              </div>
              {idx < METRICS.length - 1 && <div className="trust-glass-divider" aria-hidden="true" />}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Left Micro Statement */}
      <div className="hero-micro-statement">
        <Heart size={13} className="micro-heart-icon" aria-hidden="true" />
        <span>Your health. Our priority. Always.</span>
      </div>
    </div>
  );
}
