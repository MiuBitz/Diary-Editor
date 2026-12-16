import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage, faTags, faSearch, faLink, faBolt, faLock } from '@fortawesome/free-solid-svg-icons';

const iconMap = {
  image: faImage,
  tags: faTags,
  search: faSearch,
  link: faLink,
  bolt: faBolt,
  lock: faLock,
};

export default function FeatureCard({ title, description, icon }) {
  const selectedIcon = iconMap[icon] || faImage;

  return (
    <div className="feature-card">
      <div style={{ color: 'var(--accent-primary)', fontSize: '1.4rem' }}>
        <FontAwesomeIcon icon={selectedIcon} />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
