import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from './pages/Contact';

// About
import {
  History, Founder, VisionMission, CharitableTrust,
  AdministrativeStructure, BoardOfManagement,
} from './pages/about/AboutPages';

// Academic
import {
  HifzDivision, ShariaDivision, HigherEducation, LocalSyllabus,
  QirathTraining, ComparativeReligions, MuftiStudies,
} from './pages/academic/AcademicPages';

// Administration
import {
  GeneralAdministration, AcademicDivisionAdmin, StudentAffairsAdmin,
} from './pages/administration/AdminPages';

// Students
import {
  Admission, Prefects, Facilities, WelfareService, StudentAssociation,
} from './pages/students/StudentPages';

// Internal Divisions
import {
  WakfulKhair, GoatFarm, MilkProduction, GrindingMill,
} from './pages/divisions/DivisionPages';

function ScrollToTop() {
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<Navigate to="/about/history" replace />} />
          <Route path="/about/history" element={<History />} />
          <Route path="/about/founder" element={<Founder />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/charitable-trust" element={<CharitableTrust />} />
          <Route path="/about/administrative-structure" element={<AdministrativeStructure />} />
          <Route path="/about/board-of-management" element={<BoardOfManagement />} />

          {/* Academic */}
          <Route path="/academic" element={<Navigate to="/academic/hifz" replace />} />
          <Route path="/academic/hifz" element={<HifzDivision />} />
          <Route path="/academic/sharia" element={<ShariaDivision />} />
          <Route path="/academic/higher-education" element={<HigherEducation />} />
          <Route path="/academic/local-syllabus" element={<LocalSyllabus />} />
          <Route path="/academic/qirath" element={<QirathTraining />} />
          <Route path="/academic/comparative-religions" element={<ComparativeReligions />} />
          <Route path="/academic/mufti-studies" element={<MuftiStudies />} />

          {/* Administration */}
          <Route path="/administration" element={<Navigate to="/administration/general" replace />} />
          <Route path="/administration/general" element={<GeneralAdministration />} />
          <Route path="/administration/academic" element={<AcademicDivisionAdmin />} />
          <Route path="/administration/student-affairs" element={<StudentAffairsAdmin />} />

          {/* Students */}
          <Route path="/students" element={<Navigate to="/students/admission" replace />} />
          <Route path="/students/admission" element={<Admission />} />
          <Route path="/students/prefects" element={<Prefects />} />
          <Route path="/students/facilities" element={<Facilities />} />
          <Route path="/students/welfare" element={<WelfareService />} />
          <Route path="/students/association" element={<StudentAssociation />} />

          {/* Internal Divisions */}
          <Route path="/divisions" element={<Navigate to="/divisions/wakful-khair" replace />} />
          <Route path="/divisions/wakful-khair" element={<WakfulKhair />} />
          <Route path="/divisions/goat-farm" element={<GoatFarm />} />
          <Route path="/divisions/milk-production" element={<MilkProduction />} />
          <Route path="/divisions/grinding-mill" element={<GrindingMill />} />

          {/* Contact */}
          <Route path="/contact" element={<Contact />} />

          {/* 404 fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
