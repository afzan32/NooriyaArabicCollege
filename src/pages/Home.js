import React from 'react';
import { useNavigate } from 'react-router-dom';
import PhotoPlaceholder from '../components/PhotoPlaceholder';

const photoCards = [
  { id: 1, caption: 'Campus Life & Learning Environment' },
  { id: 2, caption: 'Students in the Hifz Hall' },
  { id: 3, caption: 'Annual Ceremony & Graduation' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* ===== HERO ===== */}
      {/* TODO: Replace hero background with college-provided photo:
          Add style={{ backgroundImage: "url('./assets/hero.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          to .hero div below */}
      <section className="hero">
        <div className="hero-pattern" />
        <div className="hero-star-pattern" />
        <div className="hero-content">
          <span className="hero-bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</span>
          <h1 className="hero-title">Nooriya Arabic College</h1>
          <p className="hero-subtitle">نورية عربية كلية</p>
          <div className="hero-divider" />
          <p className="hero-tagline">
            Illuminating minds through Islamic knowledge, Arabic language excellence, and scholarly tradition — serving the Muslim community of Sri Lanka with distinction.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => navigate('/about/history')}>
              Discover Our Story
            </button>
            <button className="btn-outline" onClick={() => navigate('/contact')}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* ===== INTRO SECTION ===== */}
      <section style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div className="intro-grid" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="intro-text">
            <span className="section-label">Welcome to</span>
            <h2 className="section-title">A Beacon of Islamic Education</h2>
            <div className="section-divider">
              <div className="section-divider-line" />
              <span className="section-divider-diamond">◆</span>
              <div className="section-divider-line" />
            </div>
            <p>
              Nooriya Arabic College stands as one of the most esteemed Islamic educational institutions in Sri Lanka. Founded with a vision to produce well-rounded scholars deeply rooted in Islamic sciences and Arabic language mastery, the college has been a cornerstone of Muslim education for generations.
            </p>
            <p>
              Our comprehensive curriculum encompasses Quranic memorisation (Hifz), Sharia sciences, Arabic language, and modern academic subjects, ensuring students are prepared for both spiritual leadership and contemporary challenges.
            </p>
            <p>
              Guided by distinguished scholars and supported by a dedicated Charitable Trust, Nooriya Arabic College continues to uphold the highest standards of Islamic learning, producing graduates who serve as imams, scholars, educators, and community leaders across Sri Lanka and beyond.
            </p>
            <div className="intro-stats">
              {[
                { num: '500+', label: 'Current Students' },
                { num: '50+', label: 'Years of Excellence' },
                { num: '200+', label: 'Qualified Graduates' },
                { num: '30+', label: 'Faculty Members' },
              ].map(({ num, label }) => (
                <div className="stat-card" key={label}>
                  <div className="stat-number">{num}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* TODO: Replace with college photo */}
          <div style={{ borderRadius: 8, overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <PhotoPlaceholder height={480} label="College Main Building — Replace with College Photo" />
          </div>
        </div>
      </section>

      {/* ===== PHOTO GRID ===== */}
      <section style={{ background: 'var(--cream-dark)', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="section-label">Our Community</span>
            <h2 className="section-title">Life at Nooriya Arabic College</h2>
            <div className="section-divider" style={{ justifyContent: 'center' }}>
              <div className="section-divider-line" />
              <span className="section-divider-diamond">◆</span>
              <div className="section-divider-line" />
            </div>
          </div>
          <div className="photo-grid">
            {photoCards.map(({ id, caption }) => (
              <div className="photo-card" key={id}>
                {/* TODO: Replace PhotoPlaceholder with <img src={`./assets/photo${id}.jpg`} alt={caption} style={{width:'100%',height:220,objectFit:'cover'}} /> */}
                <PhotoPlaceholder height={220} label={`Photo ${id} — Replace with College Image`} />
                <div className="photo-caption">{caption}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUOTE SECTION ===== */}
      <section className="quote-section">
        <div className="quote-section-pattern" />
        <div className="quote-inner">
          <p className="quote-arabic">
            طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
          </p>
          <p className="quote-translation">
            "Seeking knowledge is an obligation upon every Muslim."
          </p>
          <p className="quote-source">— Prophet Muhammad ﷺ (Ibn Majah)</p>
        </div>
      </section>

      {/* ===== PROGRAMS OVERVIEW ===== */}
      <section style={{ padding: '80px 24px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="section-label">Our Programs</span>
            <h2 className="section-title">Academic Divisions</h2>
            <div className="section-divider" style={{ justifyContent: 'center' }}>
              <div className="section-divider-line" />
              <span className="section-divider-diamond">◆</span>
              <div className="section-divider-line" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { icon: '📖', title: 'Hifz Division', desc: 'Complete Quran memorisation programme with Tajweed excellence.', path: '/academic/hifz' },
              { icon: '⚖️', title: 'Sharia Division', desc: 'Comprehensive Islamic jurisprudence and legal studies.', path: '/academic/sharia' },
              { icon: '🎓', title: 'Higher Education', desc: 'Advanced Islamic sciences and scholarly research.', path: '/academic/higher-education' },
              { icon: '📚', title: 'Local Syllabus', desc: 'Sri Lanka government curriculum alongside Islamic studies.', path: '/academic/local-syllabus' },
              { icon: '🕌', title: '10 Qirath', desc: 'Mastery of the ten authentic modes of Quran recitation.', path: '/academic/qirath' },
              { icon: '🌐', title: 'Comparative Religions', desc: 'Academic study of world religions from an Islamic perspective.', path: '/academic/comparative-religions' },
            ].map(({ icon, title, desc, path }) => (
              <div key={title} className="facility-card" onClick={() => navigate(path)} style={{ cursor: 'pointer' }}>
                <div className="facility-icon">{icon}</div>
                <div className="facility-name">{title}</div>
                <p style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 8, fontFamily: 'Lato, sans-serif' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
