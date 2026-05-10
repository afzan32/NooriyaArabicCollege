import React from 'react';
import PageHeader from '../../components/PageHeader';
import PhotoPlaceholder from '../../components/PhotoPlaceholder';

function AcademicPage({ title, desc1, desc2, curriculum, icon }) {
  return (
    <>
      <PageHeader section="Academic" title={title} />
      <div className="content-page">
        <p style={{ fontSize: 17, fontFamily: 'Amiri, serif', color: 'var(--green)' }}>
          {icon} {title}
        </p>
        <p>{desc1}</p>
        <p>{desc2}</p>
        <div className="info-box">
          <h4>Curriculum Highlights</h4>
          <ul>
            {curriculum.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
        {/* TODO: Replace with actual division photo */}
        <PhotoPlaceholder height={260} label={`${title} — Replace with College Image`} />
      </div>
    </>
  );
}

export function HifzDivision() {
  return (
    <AcademicPage
      title="Hifz Division"
      icon="📖"
      desc1="The Hifz Division is one of the most cherished programmes at Nooriya Arabic College. Students enrolled in this division commit to the noble journey of memorising the entire Holy Quran under the guidance of highly qualified Huffaz. The programme emphasises not only memorisation but also the correct application of Tajweed rules."
      desc2="Students undergo a rigorous daily schedule of recitation, revision, and individual sessions with their teacher. The programme is designed to instil a deep love of the Quran and to ensure that each graduate can recite the Quran with precision, beauty, and full command of the rules of recitation."
      curriculum={[
        'Full Quran memorisation (30 Juz)',
        'Tajweed — rules of correct Quran recitation',
        'Daily sabaq (new lesson), sabqi (recent revision), and manzil (old revision)',
        'Weekly recitation assessment and progress review',
        'Graduation upon successful Hifz examination',
      ]}
    />
  );
}

export function ShariaDivision() {
  return (
    <AcademicPage
      title="Sharia Division"
      icon="⚖️"
      desc1="The Sharia Division offers a comprehensive study of Islamic jurisprudence, theology, and legal methodology. Students gain a thorough grounding in the classical sciences of fiqh (Islamic law), usul al-fiqh (legal theory), hadith, and tafsir, preparing them to understand and apply Islamic law in contemporary contexts."
      desc2="Taught by distinguished scholars well-versed in both classical and contemporary Islamic legal thought, the programme equips graduates to serve as knowledgeable religious leaders, advisors, and educators in their communities."
      curriculum={[
        'Fiqh — Islamic jurisprudence across major madhabs',
        'Usul al-Fiqh — Principles of Islamic legal theory',
        'Hadith sciences — Study and authentication of prophetic traditions',
        'Tafsir — Quranic exegesis and interpretation',
        'Aqeedah — Islamic theology and creed',
        'Arabic language and grammar (Sarf and Nahw)',
      ]}
    />
  );
}

export function HigherEducation() {
  return (
    <AcademicPage
      title="Higher Education Division"
      icon="🎓"
      desc1="The Higher Education Division represents the pinnacle of academic achievement at Nooriya Arabic College. This advanced programme is designed for students who have completed foundational Islamic studies and wish to pursue deeper specialisation in Islamic sciences, research methodology, and scholarly discourse."
      desc2="The division prepares graduates for academic careers, positions of religious leadership, and advanced postgraduate study at national and international institutions. Emphasis is placed on original research, critical thinking, and scholarly writing."
      curriculum={[
        'Advanced Islamic jurisprudence and fatwa studies',
        'Hadith criticism and rijal (narrator evaluation)',
        'Advanced Arabic rhetoric and literature',
        'Islamic history and civilisation',
        'Research methodology and academic writing',
        'Comparative Islamic legal studies',
      ]}
    />
  );
}

export function LocalSyllabus() {
  return (
    <AcademicPage
      title="Sri Lanka Local Syllabus"
      icon="📚"
      desc1="In recognition of the importance of a well-rounded education, Nooriya Arabic College integrates the Sri Lanka government curriculum alongside its Islamic studies programme. Students prepare for national examinations including the Ordinary Level (O/L) and Advanced Level (A/L) under the Department of Examinations."
      desc2="This dual curriculum approach ensures that graduates are equipped not only with Islamic knowledge but also with nationally recognised academic qualifications that open doors to further education and professional opportunities in Sri Lankan society."
      curriculum={[
        'Mathematics and Science subjects',
        'Sinhala / Tamil language studies',
        'English language and literature',
        'History and Social Studies',
        'Preparation for O/L and A/L national examinations',
        'Islamic Studies as a core examination subject',
      ]}
    />
  );
}

export function QirathTraining() {
  return (
    <AcademicPage
      title="10 Qirath Training"
      icon="🎵"
      desc1="The Ten Qirath (Ashr Qira'at) programme is a specialised and highly advanced course in Quranic recitation. Students in this programme master all ten authentic modes of Quranic recitation as transmitted through the chains of the great scholars of recitation going back to the Prophet Muhammad ﷺ."
      desc2="This rare and prestigious programme is taught by master recitors who hold continuous chains of transmission (isnad). Completion of this programme places graduates among the most accomplished Quranic scholars, qualifying them to teach and transmit these modes to future generations."
      curriculum={[
        'The seven mutawatir qiraat of the Quran',
        'The three additional accepted qiraat',
        'Riwayat (transmission narrations) for each qira\'a',
        'Rules specific to each recitation mode',
        'Isnad chain study and verification',
        'Examination and ijazah (certification) process',
      ]}
    />
  );
}

export function ComparativeReligions() {
  return (
    <AcademicPage
      title="Comparative Religions"
      icon="🌐"
      desc1="The Comparative Religions programme offers students a scholarly and objective study of the world's major faith traditions, approached from an Islamic academic perspective. Students develop a deep understanding of Christianity, Judaism, Hinduism, Buddhism, and other faiths, enabling them to engage in informed interfaith dialogue."
      desc2="The programme emphasises respectful academic inquiry, critical analysis of religious texts, and the development of confident Islamic responses to theological questions. Graduates are prepared to serve as articulate ambassadors of Islam in diverse societal contexts."
      curriculum={[
        'Introduction to world religions and their histories',
        'Comparative theology — God, revelation, and salvation',
        'Study of major religious scriptures',
        'History of Islam\'s engagement with other faiths',
        'Dawah methodology and interfaith dialogue skills',
        'Contemporary religious issues and Islamic responses',
      ]}
    />
  );
}

export function MuftiStudies() {
  return (
    <AcademicPage
      title="Mufti Studies"
      icon="📜"
      desc1="The Mufti Studies programme is the most advanced legal specialisation offered at Nooriya Arabic College. This highly selective programme trains qualified scholars in the art and science of issuing Islamic legal opinions (fatwas) according to rigorous classical and contemporary methodologies."
      desc2="Students admitted to this programme must have completed foundational and advanced Sharia studies. They engage in intensive study of fatwa methodology, legal maxims, contemporary fiqh issues, and the responsibilities of the mufti in the modern world. The programme produces qualified muftis who can serve as reliable religious authorities for the Muslim community."
      curriculum={[
        'Advanced Usul al-Fiqh and legal maxims (qawa\'id fiqhiyya)',
        'Fatwa methodology and conditions for issuing legal opinions',
        'Contemporary fiqh issues — finance, medicine, technology',
        'Study of major fatwa collections and institutes',
        'Supervised practice in fatwa writing and research',
        'Ethics and responsibilities of the mufti',
      ]}
    />
  );
}
