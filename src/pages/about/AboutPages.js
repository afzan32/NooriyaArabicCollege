import React from 'react';
import PageHeader from '../../components/PageHeader';
import PhotoPlaceholder from '../../components/PhotoPlaceholder';

function AboutPage({ title, children }) {
  return (
    <>
      <PageHeader section="About" title={title} />
      <div className="content-page">{children}</div>
    </>
  );
}

export function History() {
  return (
    <AboutPage title="History of Nooriya Arabic College">
      <p>
        Nooriya Arabic College was established with a profound commitment to Islamic education and the promotion of Arabic language sciences in Sri Lanka. The institution was founded in response to the growing need for a structured centre of Islamic learning that could cater to the educational aspirations of the Muslim community in the region.
      </p>
      <p>
        From its humble beginnings, the college has grown steadily, expanding its academic programmes, infrastructure, and student enrolment over the decades. The dedication of its founding scholars and subsequent administrators has transformed it into one of Sri Lanka's most respected centres of Islamic and Arabic learning.
      </p>
      <p>
        Throughout its distinguished history, Nooriya Arabic College has produced generations of learned scholars, imams, and community leaders who have made invaluable contributions to the Muslim community across Sri Lanka and internationally. The college continues to build upon this proud legacy, adapting to modern educational needs while firmly maintaining its classical Islamic values and scholarly traditions.
      </p>
      {/* TODO: Replace with college-provided historical photos */}
      <PhotoPlaceholder height={300} label="Historical College Photo — Replace with College Image" />
    </AboutPage>
  );
}

export function Founder() {
  return (
    <AboutPage title="Our Founder">
      <p>
        The visionary founder of Nooriya Arabic College dedicated his life to the service of Islamic education and the upliftment of the Muslim community. Possessing deep knowledge in Islamic sciences and a passionate commitment to nurturing the next generation of scholars, the founder laid the foundations of an institution that would endure for generations.
      </p>
      <p>
        Trained in classical Islamic scholarship, the founder brought together a distinguished body of teachers and scholars to form the academic backbone of the college. His emphasis on combining rigorous Islamic sciences with a compassionate, community-oriented ethos shaped the college's distinct identity and enduring mission.
      </p>
      <p>
        The founder's legacy lives on in every graduate of the college, in every Quran memorised within its halls, and in every scholar who carries the light of Islamic knowledge into the world. The college community honours his memory through continued dedication to excellence in education and service to Allah ﷻ.
      </p>
      {/* TODO: Replace with founder's photograph */}
      <PhotoPlaceholder height={280} label="Founder's Portrait — Replace with College Image" />
    </AboutPage>
  );
}

export function VisionMission() {
  return (
    <AboutPage title="Vision & Mission">
      <h3>Our Vision</h3>
      <p>
        To be the leading centre of Islamic and Arabic education in Sri Lanka, producing scholars of excellence who embody the values of the Quran and Sunnah, and who serve as a beacon of guidance for the Muslim community and humanity at large.
      </p>
      <h3>Our Mission</h3>
      <p>
        Our mission is to provide a holistic, high-quality Islamic education that combines classical scholarship with modern academic disciplines. We are committed to nurturing students in spiritual development, intellectual growth, moral character, and practical leadership skills.
      </p>
      <div className="info-box">
        <h4>Core Values</h4>
        <ul>
          {['Taqwa — Consciousness of Allah in all endeavours', 'Ilm — Unwavering pursuit of knowledge', 'Adl — Justice and fairness in all dealings', 'Ikhlas — Sincerity of purpose and intention', 'Khidma — Service to community and humanity', 'Itqan — Excellence and mastery in every field'].map(v => <li key={v}>{v}</li>)}
        </ul>
      </div>
      <p>
        We strive to maintain an environment where learning flourishes, where Islamic values are lived daily, and where every student is supported to reach their fullest potential as a Muslim scholar and human being.
      </p>
    </AboutPage>
  );
}

export function CharitableTrust() {
  return (
    <AboutPage title="Charitable Trust & Arabic College">
      <p>
        The Nooriya Charitable Trust serves as the administrative and financial backbone that supports the operations of Nooriya Arabic College. Established under Sri Lankan law as a registered charitable organisation, the Trust ensures the sustainable management of the college's resources and the ongoing welfare of its students and staff.
      </p>
      <p>
        The Trust mobilises charitable donations, endowments, and grants from the Muslim community — locally and internationally — to fund scholarships, infrastructure development, faculty salaries, and welfare programmes for students in need. This philanthropic foundation reflects the Islamic principle of Waqf and the collective responsibility of the Ummah to support Islamic education.
      </p>
      <p>
        The relationship between the Charitable Trust and the Arabic College is one of symbiotic partnership: the Trust provides the financial and administrative governance while the College delivers the academic and spiritual mission. Together, they uphold the founders' original vision of providing accessible, world-class Islamic education to the Muslims of Sri Lanka.
      </p>
      {/* TODO: Replace with trust office or document photo */}
      <PhotoPlaceholder height={260} label="Trust Office Photo — Replace with College Image" />
    </AboutPage>
  );
}

export function AdministrativeStructure() {
  return (
    <AboutPage title="Administrative Structure">
      <p>
        Nooriya Arabic College operates under a well-defined administrative structure designed to ensure transparent governance, academic excellence, and effective service delivery. The structure is overseen by the Board of Management, with day-to-day operations managed by the Principal and the Administrative Office.
      </p>
      <div className="info-box">
        <h4>Organisational Hierarchy</h4>
        <ul>
          {[
            'Board of Management — Highest governing body',
            'Principal / Dean — Academic and administrative leadership',
            'Deputy Principal — Operational coordination',
            'Head of Academic Division — Curriculum oversight',
            'Head of Student Affairs — Student welfare and discipline',
            'Administrative Officer — Finance and HR management',
            'Faculty Heads — Departmental leadership',
          ].map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <p>
        This structure ensures accountability at every level and provides clear lines of communication between governance, administration, faculty, and students. Regular meetings of each body ensure the college remains responsive to community needs and committed to continuous improvement.
      </p>
    </AboutPage>
  );
}

export function BoardOfManagement() {
  return (
    <AboutPage title="Board of Management">
      <p>
        The Board of Management is the highest governing body of Nooriya Arabic College. Comprising distinguished scholars, community leaders, legal professionals, and education specialists, the Board provides strategic direction, policy oversight, and fiduciary governance of the institution.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20, margin: '28px 0' }}>
        {[
          { name: 'Sheikh [Name]', role: 'Chairman' },
          { name: 'Ustadh [Name]', role: 'Vice Chairman' },
          { name: '[Name]', role: 'Secretary' },
          { name: '[Name]', role: 'Treasurer' },
          { name: 'Sheikh [Name]', role: 'Member' },
          { name: '[Name]', role: 'Member' },
        ].map(({ name, role }) => (
          <div className="org-card" key={role} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>👤</div>
            <div className="org-name">{name}</div>
            <div className="org-role">{role}</div>
          </div>
        ))}
      </div>
      <p>
        Board members are elected or appointed in accordance with the Charitable Trust's governing documents. They serve fixed terms and are accountable to the college community and the broader Muslim public. The Board meets regularly to review institutional performance, approve budgets, and guide strategic initiatives.
      </p>
      <p style={{ fontSize: 13, color: 'var(--text-light)', fontStyle: 'italic' }}>
        * Member names to be updated by the college administration.
      </p>
    </AboutPage>
  );
}
