import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const menuData = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'History', path: '/about/history' },
      { label: 'Founder', path: '/about/founder' },
      { label: 'Vision & Mission', path: '/about/vision-mission' },
      { label: 'Charitable Trust & Arabic College', path: '/about/charitable-trust' },
      { label: 'Administrative Structure', path: '/about/administrative-structure' },
      { label: 'Board of Management', path: '/about/board-of-management' },
    ],
  },
  {
    label: 'Academic',
    children: [
      { label: 'Hifz Division', path: '/academic/hifz' },
      { label: 'Sharia Division', path: '/academic/sharia' },
      { label: 'Higher Education Division', path: '/academic/higher-education' },
      { label: 'Sri Lanka Local Syllabus', path: '/academic/local-syllabus' },
      { label: '10 Qirath Training', path: '/academic/qirath' },
      { label: 'Comparative Religions', path: '/academic/comparative-religions' },
      { label: 'Mufti Studies', path: '/academic/mufti-studies' },
    ],
  },
  {
    label: 'Administration',
    children: [
      { label: 'General Administration', path: '/administration/general' },
      { label: 'Academic Division', path: '/administration/academic' },
      { label: 'Student Affairs', path: '/administration/student-affairs' },
    ],
  },
  {
    label: 'Students',
    children: [
      { label: 'Admission', path: '/students/admission' },
      { label: 'Prefects', path: '/students/prefects' },
      { label: 'Facilities', path: '/students/facilities' },
      { label: 'Welfare Service', path: '/students/welfare' },
      { label: 'Student Association', path: '/students/association' },
    ],
  },
  {
    label: 'Internal Divisions',
    children: [
      { label: 'Wakful Khair', path: '/divisions/wakful-khair' },
      { label: 'Goat Farm', path: '/divisions/goat-farm' },
      { label: 'Milk Production', path: '/divisions/milk-production' },
      { label: 'Grinding Mill', path: '/divisions/grinding-mill' },
    ],
  },
  { label: 'Contact Us', path: '/contact' },
];

function NavItem({ item, onNavigate, closeAll }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  if (!item.children) {
    return (
      <li className="nav-item">
        <button className="nav-link" onClick={() => onNavigate(item.path)}>
          {item.label}
        </button>
      </li>
    );
  }

  return (
    <li className={`nav-item${open ? ' open' : ''}`} ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}>
      <button className="nav-link" onClick={() => setOpen(!open)}>
        {item.label} <span className="nav-arrow">▾</span>
      </button>
      <div className="dropdown">
        {item.children.map((child) => (
          <span key={child.path} className="dropdown-item"
            onClick={() => { onNavigate(child.path); setOpen(false); }}>
            {child.label}
          </span>
        ))}
      </div>
    </li>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
    setMobileOpen(false);
    setMobileExpanded(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => handleNavigate('/')}>
          <div className="navbar-logo-icon">☪</div>
          <div className="navbar-brand-text">
            <span className="navbar-brand-arabic">نورية عربية كلية</span>
            <span className="navbar-brand-english">Nooriya Arabic College</span>
          </div>
        </div>

        <ul className="navbar-menu">
          {menuData.map((item) => (
            <NavItem key={item.label} item={item} onNavigate={handleNavigate} />
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {menuData.map((item) => (
          <div key={item.label} className="mobile-nav-item">
            <button className="mobile-nav-link"
              onClick={() => {
                if (!item.children) handleNavigate(item.path);
                else setMobileExpanded(mobileExpanded === item.label ? null : item.label);
              }}>
              {item.label}
              {item.children && <span>{mobileExpanded === item.label ? '▴' : '▾'}</span>}
            </button>
            {item.children && (
              <div className={`mobile-dropdown${mobileExpanded === item.label ? ' open' : ''}`}>
                {item.children.map((child) => (
                  <span key={child.path} className="mobile-dropdown-item"
                    onClick={() => handleNavigate(child.path)}>
                    {child.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
