'use client';

import React, { useState } from 'react';
import { siteConfig } from '../config/site';
import Button from './Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrophy, faPersonRunning, faCompass, faMicrophone, faSeedling, faRotateRight } from '@fortawesome/free-solid-svg-icons';

const iconMap = {
  trophy: faTrophy,
  'person-running': faPersonRunning,
  compass: faCompass,
  microphone: faMicrophone,
  seedling: faSeedling,
};

export default function InteractiveJar() {
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const drawCookie = () => {
    setIsDrawing(true);
    setTimeout(() => {
      if (currentIndex === null) {
        setCurrentIndex(0);
      } else {
        setCurrentIndex((prev) => (prev + 1) % siteConfig.cookieMemories.length);
      }
      setIsDrawing(false);
    }, 300);
  };

  const activeCookie = currentIndex !== null ? siteConfig.cookieMemories[currentIndex] : null;

  return (
    <div className="interactive-section">
      <div className="jar-container">
        <div className="jar-trigger-box glass-card" onClick={drawCookie}>
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/cookie-badge.png`}
            alt="Cookie Badge"
            style={{
              width: '120px',
              height: '120px',
              filter: isDrawing ? 'brightness(1.4) scale(1.1)' : 'brightness(1)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
          />
          <p style={{ marginTop: '0.75rem', fontWeight: '600', color: 'var(--accent-light)' }}>
            {isDrawing ? 'Reaching into the jar...' : 'Click cookie to reach inside! 🍪'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button onClick={drawCookie} variant="primary">
            {activeCookie ? (
              <>
                <FontAwesomeIcon icon={faRotateRight} /> Draw Another Cookie
              </>
            ) : (
              'Reach into the Cookie Jar ✨'
            )}
          </Button>
        </div>

        {activeCookie && (
          <div key={activeCookie.id} className="glass-card cookie-card-result animate-cookie-draw">
            <div className="cookie-card-header">
              <span className="cookie-tag">{activeCookie.tag}</span>
              <span className="cookie-date">{activeCookie.date}</span>
            </div>
            <h3 style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FontAwesomeIcon icon={iconMap[activeCookie.icon] || faTrophy} style={{ color: 'var(--accent-primary)' }} />
              {activeCookie.title}
            </h3>
            <p style={{ marginTop: '0.75rem', color: 'var(--text-secondary)' }}>{activeCookie.content}</p>
            <div className="cookie-quote">"{activeCookie.quote}"</div>
          </div>
        )}
      </div>
    </div>
  );
}
