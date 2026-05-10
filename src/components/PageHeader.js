import React from 'react';

export default function PageHeader({ section, title }) {
  return (
    <div className="page-header">
      <div className="page-header-pattern" />
      <div className="page-header-inner">
        <div className="breadcrumb">
          <span>Home</span>
          {section && <><span className="breadcrumb-sep">›</span><span>{section}</span></>}
          <span className="breadcrumb-sep">›</span>
          <span style={{ color: 'rgba(255,255,255,0.85)' }}>{title}</span>
        </div>
        <h1 className="page-title">{title}</h1>
        <div className="page-title-underline" />
      </div>
    </div>
  );
}
