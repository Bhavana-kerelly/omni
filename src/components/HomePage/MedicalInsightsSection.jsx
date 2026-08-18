import React from 'react';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export default function MedicalInsightsSection() {
  const ARTICLES = [
    {
      id: 'art-1',
      category: 'MEDICAL GUIDE',
      title: 'Understanding Minimally Invasive Cardiac Interventions & TAVI',
      desc: 'How non-surgical valve replacements and 3D precision imaging are transforming recovery timelines for cardiac patients.',
      author: 'Dr. K. Srinivas Rao',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'art-2',
      category: 'EXPERT INSIGHT',
      title: 'Early Warning Indicators for Neurovascular & Stroke Symptoms',
      desc: 'Crucial signs of cerebral ischemia and how rapid 24/7 neuro-thrombolysis prevents long-term neurological deficit.',
      author: 'Dr. Rajesh V. Nambiar',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=600&auto=format&fit=crop'
    },
    {
      id: 'art-3',
      category: 'LATEST UPDATE',
      title: 'Robotic Surgery Breakthroughs in Urology & Gynecological Oncology',
      desc: 'Sub-millimeter 3D wristed articulation reduces hospital stay to 48 hours with minimal postoperative pain.',
      author: 'Dr. Ananya Sharma',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=600&auto=format&fit=crop'
    }
  ];

  return (
    <section className="insights-section" id="blogs">
      <div className="section-container">
        <div className="section-header-split">
          <div>
            <span className="section-eyebrow">KNOWLEDGE PLATFORM</span>
            <h2 className="section-title-dark">UNDERSTAND YOUR HEALTH</h2>
            <p className="section-lead-muted">
              Evidence-based medical publications and health guides written by our senior hospital board.
            </p>
          </div>
          <button type="button" className="btn-omni-secondary">
            <BookOpen size={15} aria-hidden="true" />
            <span>VIEW ALL PUBLICATIONS</span>
          </button>
        </div>

        <div className="insights-grid">
          {ARTICLES.map((art) => (
            <article key={art.id} className="insight-card">
              <div className="insight-image-wrapper">
                <img src={art.image} alt={art.title} className="insight-img" />
                <span className="insight-category-tag">{art.category}</span>
              </div>

              <div className="insight-body">
                <div className="insight-meta">
                  <span>{art.author}</span>
                  <span className="meta-dot">•</span>
                  <span className="read-time">
                    <Clock size={12} className="clock-icon" />
                    {art.readTime}
                  </span>
                </div>

                <h3 className="insight-title">{art.title}</h3>
                <p className="insight-desc">{art.desc}</p>

                <div className="insight-link">
                  <span>READ ARTICLE</span>
                  <ArrowRight size={14} className="arrow-icon" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
