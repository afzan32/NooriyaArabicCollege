import React from 'react';
import PageHeader from '../../components/PageHeader';
import PhotoPlaceholder from '../../components/PhotoPlaceholder';

function DivisionPage({ title, desc1, desc2, highlights, icon }) {
  return (
    <>
      <PageHeader section="Internal Divisions" title={title} />
      <div className="content-page">
        <div className="division-hero-card">
          {/* TODO: Replace with actual division photo */}
          <PhotoPlaceholder height={300} label={`${title} — Replace with College Image`} />
          <div className="division-card-body">
            <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
            <h3>{title}</h3>
            <p>{desc1}</p>
            <p>{desc2}</p>
          </div>
        </div>
        <div className="info-box" style={{ marginTop: 32 }}>
          <h4>Key Highlights</h4>
          <ul>
            {highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        </div>
      </div>
    </>
  );
}

export function WakfulKhair() {
  return (
    <DivisionPage
      title="Wakful Khair"
      icon="🤲"
      desc1="Wakful Khair is the charitable and community outreach division of Nooriya Arabic College. Operating under the Charitable Trust, this division channels donations, endowments (awqaf), and philanthropic contributions from supporters to fund the college's educational mission and community welfare programmes."
      desc2="Through Wakful Khair, the college maintains a transparent and accountable charitable fund that supports student scholarships, faculty welfare, infrastructure development, and assistance to the underprivileged in the surrounding community. The division upholds the Islamic tradition of waqf — perpetual charitable giving for the pleasure of Allah ﷻ."
      highlights={[
        'Management of charitable endowments and waqf assets',
        'Student scholarship fund administration',
        'Community welfare distribution programmes',
        'Ramadan food and charity initiatives',
        'Infrastructure development fund management',
        'Annual charitable reports and donor acknowledgement',
      ]}
    />
  );
}

export function GoatFarm() {
  return (
    <DivisionPage
      title="Goat Farm"
      icon="🐐"
      desc1="The Goat Farm is one of the self-sustaining enterprises operated by Nooriya Arabic College to generate income in support of its educational mission. The farm maintains a herd of productive goats managed under the supervision of trained staff, contributing to the college's financial sustainability and providing practical agricultural training opportunities."
      desc2="The farm produces quality livestock that is sold locally, and during the Qurbani (Eid al-Adha) season, the farm serves the local Muslim community by providing certified halal animals. Revenue generated from the farm is channelled back into the college's operational and student welfare funds."
      highlights={[
        'Sustainable goat rearing and breeding programme',
        'Halal livestock supply for the local Muslim community',
        'Qurbani animal provision during Eid al-Adha',
        'Revenue contribution to college operations',
        'Agricultural training for interested students',
        'Veterinary care and herd health management',
      ]}
    />
  );
}

export function MilkProduction() {
  return (
    <DivisionPage
      title="Milk Production"
      icon="🥛"
      desc1="The Milk Production division operates as part of the college's integrated agricultural enterprise, contributing fresh dairy products for the college canteen and for sale within the local community. This division reflects the college's commitment to self-sufficiency and community service while generating supplementary income for institutional operations."
      desc2="The milk production unit maintains dairy animals under hygienic and humane conditions, producing fresh, wholesome milk that meets food safety standards. Students benefit from access to nutritious dairy products, and the surplus is made available to the surrounding community at affordable prices."
      highlights={[
        'Daily fresh milk production for college canteen use',
        'Surplus milk supplied to local community',
        'Hygienic and certified dairy production standards',
        'Income generation supporting college operations',
        'Animal husbandry training for agriculture students',
        'Seasonal dairy product variations',
      ]}
    />
  );
}

export function GrindingMill() {
  return (
    <DivisionPage
      title="Grinding Mill"
      icon="⚙️"
      desc1="The Grinding Mill is a community-service and income-generating unit operated by Nooriya Arabic College. The mill provides flour grinding and grain processing services to the local community, offering an essential service while generating revenue that supports the college's educational and welfare activities."
      desc2="By operating this community facility, the college demonstrates its commitment to being an active, contributing member of the wider community beyond its educational mission. The mill also provides practical vocational training opportunities for students interested in small-scale agro-processing enterprises."
      highlights={[
        'Grain and spice grinding services for the local community',
        'Flour and rice milling with modern equipment',
        'Affordable community pricing in line with Islamic economic principles',
        'Revenue contribution to college operational budget',
        'Vocational training opportunity for students',
        'Maintenance and operations managed by college staff',
      ]}
    />
  );
}
