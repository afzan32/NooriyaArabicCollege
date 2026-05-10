import React, { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import PhotoPlaceholder from '../../components/PhotoPlaceholder';

export function Admission() {
  const [form, setForm] = useState({ name: '', dob: '', guardian: '', phone: '', email: '', programme: '', address: '' });
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <>
      <PageHeader section="Students" title="Admission" />
      <div className="content-page">
        <p>
          Nooriya Arabic College welcomes applications from students who are committed to pursuing Islamic education with sincerity and dedication. Admissions are open to male students who meet the eligibility criteria for their chosen programme. The college reviews applications holistically, considering academic ability, character, and motivation.
        </p>
        <div className="info-box" style={{ marginBottom: 32 }}>
          <h4>Admission Requirements</h4>
          <ul>
            {[
              'Basic Quran reading ability (for all programmes)',
              'Completed primary education (minimum)',
              'Parent or guardian consent and undertaking',
              'Completed application form with supporting documents',
              'Entrance assessment (conducted at the college)',
              'Interview with the Admissions Committee',
            ].map(r => <li key={r}>{r}</li>)}
          </ul>
        </div>
        <h3>Application Form</h3>
        <p style={{ marginBottom: 24 }}>
          Please complete the form below to apply for admission. Our admissions office will contact you within 7 working days.
        </p>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Student Full Name *</label>
            <input className="form-input" name="name" value={form.name} onChange={handle} placeholder="Enter full name" />
          </div>
          <div className="form-group">
            <label className="form-label">Date of Birth *</label>
            <input className="form-input" type="date" name="dob" value={form.dob} onChange={handle} />
          </div>
          <div className="form-group">
            <label className="form-label">Parent / Guardian Name *</label>
            <input className="form-input" name="guardian" value={form.guardian} onChange={handle} placeholder="Parent or guardian name" />
          </div>
          <div className="form-group">
            <label className="form-label">Contact Phone *</label>
            <input className="form-input" name="phone" value={form.phone} onChange={handle} placeholder="07X XXX XXXX" />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" name="email" value={form.email} onChange={handle} placeholder="example@email.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Programme Applying For *</label>
            <select className="form-select" name="programme" value={form.programme} onChange={handle}>
              <option value="">Select programme…</option>
              <option>Hifz Division</option>
              <option>Sharia Division</option>
              <option>Higher Education Division</option>
              <option>Sri Lanka Local Syllabus</option>
              <option>10 Qirath Training</option>
              <option>Comparative Religions</option>
              <option>Mufti Studies</option>
            </select>
          </div>
          <div className="form-group full">
            <label className="form-label">Home Address *</label>
            <input className="form-input" name="address" value={form.address} onChange={handle} placeholder="Full home address" />
          </div>
        </div>
        <button className="btn-submit" onClick={() => alert('Thank you for your application! We will contact you shortly.')}>
          Submit Application
        </button>
      </div>
    </>
  );
}

export function Prefects() {
  const prefects = [
    { name: '[Student Name]', class: 'Year 5', role: 'Head Prefect', house: 'Noor' },
    { name: '[Student Name]', class: 'Year 5', role: 'Deputy Head Prefect', house: 'Hidaya' },
    { name: '[Student Name]', class: 'Year 4', role: 'Academic Prefect', house: 'Noor' },
    { name: '[Student Name]', class: 'Year 4', role: 'Discipline Prefect', house: 'Fajr' },
    { name: '[Student Name]', class: 'Year 4', role: 'Sports Prefect', house: 'Hidaya' },
    { name: '[Student Name]', class: 'Year 3', role: 'Library Prefect', house: 'Noor' },
    { name: '[Student Name]', class: 'Year 3', role: 'Prayer Prefect', house: 'Fajr' },
    { name: '[Student Name]', class: 'Year 3', role: 'Environment Prefect', house: 'Hidaya' },
  ];
  return (
    <>
      <PageHeader section="Students" title="Prefects" />
      <div className="content-page">
        <p>
          The prefect system at Nooriya Arabic College empowers responsible and distinguished students to serve as leaders and role models within the college community. Prefects assist with daily college routines, support the maintenance of discipline and order, and act as a bridge between the student body and college administration.
        </p>
        <p>
          Prefects are selected based on their academic performance, character, leadership qualities, and contributions to college life. Serving as a prefect is considered a great honour and a significant responsibility.
        </p>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Class</th>
                <th>Role</th>
                <th>House</th>
              </tr>
            </thead>
            <tbody>
              {prefects.map((p, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.class}</td>
                  <td>{p.role}</td>
                  <td>{p.house}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic', marginTop: 16 }}>
          * Prefect names to be updated by college administration each academic year.
        </p>
      </div>
    </>
  );
}

export function Facilities() {
  const facilities = [
    { icon: '🕌', name: 'College Masjid', desc: 'A dedicated mosque for daily prayers, Friday Jumu\'ah, and spiritual programmes.' },
    { icon: '📚', name: 'Library', desc: 'A well-stocked Islamic library with classical and contemporary resources.' },
    { icon: '🏫', name: 'Classrooms', desc: 'Modern, well-equipped classrooms designed for focused Islamic learning.' },
    { icon: '🛏️', name: 'Dormitory', desc: 'Comfortable residential accommodation for outstation students.' },
    { icon: '🍽️', name: 'Canteen', desc: 'A halal canteen providing nutritious meals throughout the day.' },
    { icon: '⚽', name: 'Sports Ground', desc: 'Open sports and recreational space for physical fitness activities.' },
    { icon: '💻', name: 'Computer Lab', desc: 'Modern computer facilities for academic research and digital literacy.' },
    { icon: '🏥', name: 'Medical Room', desc: 'On-site first aid and basic medical care for student welfare.' },
  ];
  return (
    <>
      <PageHeader section="Students" title="Facilities" />
      <div className="content-page" style={{ maxWidth: 1100 }}>
        <p>
          Nooriya Arabic College is committed to providing a safe, comfortable, and well-equipped environment that supports both the academic and personal development of every student. Our facilities are maintained to the highest standards to ensure an ideal learning atmosphere.
        </p>
        <div className="facilities-grid">
          {facilities.map(({ icon, name, desc }) => (
            <div className="facility-card" key={name}>
              <div className="facility-icon">{icon}</div>
              <div className="facility-name">{name}</div>
              <p style={{ fontSize: 13, color: 'var(--text-light)', marginTop: 8, fontFamily: 'Lato' }}>{desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          {/* TODO: Replace with actual campus photos */}
          <PhotoPlaceholder height={280} label="Campus Facilities — Replace with College Image" />
        </div>
      </div>
    </>
  );
}

export function WelfareService() {
  return (
    <>
      <PageHeader section="Students" title="Welfare Service" />
      <div className="content-page">
        <p>
          The welfare of every student at Nooriya Arabic College is of paramount importance. Our dedicated Welfare Service team works tirelessly to ensure that all students — regardless of their financial circumstances or personal challenges — have the support they need to succeed in their studies.
        </p>
        <div className="welfare-grid">
          {[
            { icon: '💰', title: 'Financial Aid & Scholarships', desc: 'Need-based financial assistance and merit scholarships are available to deserving students. Applications are reviewed each academic year.' },
            { icon: '🧠', title: 'Academic Support', desc: 'Additional tutoring, revision sessions, and mentoring are provided to students who require extra academic assistance.' },
            { icon: '❤️', title: 'Counselling Services', desc: 'Confidential counselling is available for students facing personal, emotional, or family difficulties during their studies.' },
            { icon: '🏠', title: 'Accommodation Support', desc: 'Assistance is provided to outstation students in securing appropriate and affordable accommodation near the college.' },
            { icon: '🍱', title: 'Meal Assistance', desc: 'Students from underprivileged backgrounds may be eligible for subsidised meal programmes funded by the Charitable Trust.' },
            { icon: '📞', title: 'Parent Liaison', desc: 'Regular communication with parents and guardians is maintained to ensure families are informed and involved in student progress.' },
          ].map(({ icon, title, desc }) => (
            <div className="welfare-card" key={title}>
              <div className="welfare-card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function StudentAssociation() {
  return (
    <>
      <PageHeader section="Students" title="Student Association" />
      <div className="content-page">
        <p>
          The Nooriya Arabic College Student Association (NASA) is the official representative body of the student community. The association plays a vital role in organising co-curricular activities, representing student interests to the administration, and fostering a strong sense of brotherhood and community among students.
        </p>
        <p>
          The Student Association organises Islamic awareness programmes, inter-class competitions, guest lecture series, community service initiatives, and the annual college cultural night. It also serves as a platform for developing student leadership skills and civic responsibility.
        </p>
        <div className="org-chart">
          <div className="org-top">
            <div className="org-card top-card">
              <div style={{ fontSize: 22, marginBottom: 6 }}>👑</div>
              <div className="org-name">[Student Name]</div>
              <div className="org-role">President</div>
            </div>
          </div>
          <div className="org-connector-v" />
          <div className="org-row">
            {['Vice President', 'Secretary', 'Treasurer', 'Sports Secretary', 'Cultural Secretary'].map(role => (
              <div className="org-card" key={role}>
                <div style={{ fontSize: 20, marginBottom: 6 }}>👤</div>
                <div className="org-name">[Student Name]</div>
                <div className="org-role">{role}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="info-box" style={{ marginTop: 20 }}>
          <h4>Upcoming Student Association Events</h4>
          <ul>
            {[
              'Annual Islamic Quiz Competition — Date TBC',
              'Inter-Division Quranic Recitation Contest — Date TBC',
              'Community Iftar Programme — Date TBC',
              'Annual College Sports Day — Date TBC',
              'Graduation Ceremony & Awards Night — Date TBC',
            ].map(e => <li key={e}>{e}</li>)}
          </ul>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic', marginTop: 8 }}>
          * Student names and event dates to be updated by the college administration.
        </p>
      </div>
    </>
  );
}
