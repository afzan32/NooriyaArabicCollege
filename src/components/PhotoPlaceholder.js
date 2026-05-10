import React from 'react';

// TODO: Replace this component with <img src="./assets/your-photo.jpg" alt="..." />
// when college-provided photos are available.
export default function PhotoPlaceholder({ height = 260, label = 'Photo — Replace with College Image' }) {
  return (
    <div
      className="photo-placeholder"
      style={{ height }}
      aria-label="Placeholder image"
    >
      <span className="photo-placeholder-icon">📷</span>
      <span style={{ fontSize: 13, textAlign: 'center', padding: '0 12px' }}>{label}</span>
    </div>
  );
}
