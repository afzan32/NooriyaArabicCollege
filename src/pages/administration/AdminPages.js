import React from 'react';
import PageHeader from '../../components/PageHeader';

function OrgCard({ name, role, isTop }) {
  return (
    <div className={`org-card${isTop ? ' top-card' : ''}`}>
      <div style={{ fontSize: 24, marginBottom: 8 }}>👤</div>
      <div className="org-name">{name}</div>
      <div className="org-role">{role}</div>
    </div>
  );
}

export function GeneralAdministration() {
  return (
    <>
      <PageHeader section="Administration" title="General Administration" />
      <div className="content-page">
        <p>
          The General Administration of Nooriya Arabic College oversees the day-to-day operational management of the institution. Under the leadership of the Principal, the administrative team coordinates human resources, finance, infrastructure, communications, and institutional compliance.
        </p>
        <p>
          The administrative office serves as the central point of contact for students, parents, faculty, and external stakeholders. It ensures that all departments function efficiently and in alignment with the strategic goals set by the Board of Management.
        </p>
        <div className="org-chart">
          <div className="org-top">
            <OrgCard name="Sheikh / Dr. [Name]" role="Principal" isTop />
          </div>
          <div className="org-connector-v" />
          <div className="org-row">
            <OrgCard name="[Name]" role="Deputy Principal" />
            <OrgCard name="[Name]" role="Administrative Officer" />
            <OrgCard name="[Name]" role="Finance Manager" />
          </div>
          <div style={{ marginTop: 16 }} />
          <div className="org-row">
            <OrgCard name="[Name]" role="HR Coordinator" />
            <OrgCard name="[Name]" role="Maintenance Supervisor" />
            <OrgCard name="[Name]" role="Communications Officer" />
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic' }}>
          * Staff names and designations to be updated by college administration.
        </p>
      </div>
    </>
  );
}

export function AcademicDivisionAdmin() {
  return (
    <>
      <PageHeader section="Administration" title="Academic Division" />
      <div className="content-page">
        <p>
          The Academic Division administration coordinates all academic programmes, faculty affairs, curriculum development, examinations, and academic performance monitoring. It works closely with the Principal and individual faculty heads to ensure consistent delivery of high-quality education across all departments.
        </p>
        <p>
          This division is responsible for academic scheduling, syllabus review, assessment coordination, and the academic calendar. It also manages faculty recruitment, professional development, and performance evaluation in collaboration with the General Administration.
        </p>
        <div className="org-chart">
          <div className="org-top">
            <OrgCard name="[Name]" role="Head of Academic Division" isTop />
          </div>
          <div className="org-connector-v" />
          <div className="org-row">
            <OrgCard name="[Name]" role="Hifz Division Head" />
            <OrgCard name="[Name]" role="Sharia Division Head" />
            <OrgCard name="[Name]" role="Higher Education Head" />
            <OrgCard name="[Name]" role="Local Syllabus Head" />
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic' }}>
          * Staff names to be updated by college administration.
        </p>
      </div>
    </>
  );
}

export function StudentAffairsAdmin() {
  return (
    <>
      <PageHeader section="Administration" title="Student Affairs" />
      <div className="content-page">
        <p>
          The Student Affairs division is dedicated to the holistic development and welfare of all students at Nooriya Arabic College. This department oversees student admissions, discipline, counselling, extracurricular activities, welfare programmes, and the student association.
        </p>
        <p>
          Through the Student Affairs office, the college ensures that every student's academic journey is supported by a nurturing, disciplined, and enriching campus environment. The office works closely with parents, academic staff, and community organisations to address student needs and to create a positive learning community.
        </p>
        <div className="org-chart">
          <div className="org-top">
            <OrgCard name="[Name]" role="Head of Student Affairs" isTop />
          </div>
          <div className="org-connector-v" />
          <div className="org-row">
            <OrgCard name="[Name]" role="Admissions Officer" />
            <OrgCard name="[Name]" role="Student Counsellor" />
            <OrgCard name="[Name]" role="Welfare Coordinator" />
            <OrgCard name="[Name]" role="Discipline Officer" />
          </div>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic' }}>
          * Staff names to be updated by college administration.
        </p>
      </div>
    </>
  );
}
