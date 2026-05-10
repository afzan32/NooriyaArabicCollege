import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  const go = (path) => { navigate(path); window.scrollTo({ top: 0 }); };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-name">Nooriya Arabic College</div>
            <div className="footer-brand-arabic" style={{ fontFamily: 'Scheherazade New, serif', fontSize: 20, color: 'rgba(201,168,76,0.7)', marginBottom: 10 }}>
              نورية عربية كلية
            </div>
            <p className="footer-brand-desc">
              Dedicated to excellence in Islamic and Arabic education, nurturing scholars who serve the community with knowledge, integrity, and faith since our founding.
            </p>
            <div className="footer-social">
              {[
                { icon: '📘', label: 'Facebook' },
                { icon: '📸', label: 'Instagram' },
                { icon: '💬', label: 'WhatsApp' },
                { icon: '▶', label: 'YouTube' },
              ].map(({ icon, label }) => (
                <a key={label} href="#" className="footer-social-link" title={label} aria-label={label}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about/history' },
                { label: 'Academics', path: '/academic/hifz' },
                { label: 'Administration', path: '/administration/general' },
                { label: 'Students', path: '/students/admission' },
                { label: 'Contact Us', path: '/contact' },
              ].map(({ label, path }) => (
                <li key={path}><span onClick={() => go(path)}>{label}</span></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Contact</div>
            <ul className="footer-links">
              <li><span>📍 C837+VVM, Thoppur, Sri Lanka</span></li>
              <li><span>📞 075 260 9911</span></li>
              <li><span>✉ info@nooriyacollege.lk</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 Nooriya Arabic College. All rights reserved.</p>
          <p className="footer-credit">
            Designed & Developed by <a href="tel:0752609911">TPR Tech | 075 260 9911</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
