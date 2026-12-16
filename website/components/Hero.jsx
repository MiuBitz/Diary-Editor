import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWindowMaximize, faCode, faArrowDown } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '../config/site';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Hero() {
  return (
    <section className="landing-section" style={{ textAlign: 'center', paddingTop: '6rem', paddingBottom: '4rem' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <div className="badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <FontAwesomeIcon icon={faWindowMaximize} style={{ color: '#c4714a', width: '13px', height: '13px' }} />
          <span>Windows desktop app · Free &amp; open source</span>
        </div>
        <h1 className="heading-xl">{siteConfig.title}</h1>
        <p className="subheading-text" style={{ fontSize: '24px', fontWeight: '500', marginBottom: '1.5rem' }}>
          {siteConfig.tagline}
        </p>
        <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.7', marginBottom: '2.5rem', fontWeight: '300' }}>
          {siteConfig.description}
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={siteConfig.repoUrl} target="_blank" rel="noreferrer" className="btn-cta btn-cta-dark" style={{ padding: '12px 28px', fontSize: '15px' }}>
            <FontAwesomeIcon icon={faCode} style={{ width: '16px', height: '16px' }} /> Get it on GitHub
          </a>
          <a href="#how-it-works" className="btn-cta btn-cta-outline" style={{ padding: '12px 28px', fontSize: '15px' }}>
            See how it works <FontAwesomeIcon icon={faArrowDown} style={{ width: '14px', height: '14px' }} />
          </a>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '1040px', marginTop: '3.5rem' }}>
        <img
          src={`${basePath}/images/workspace.png`}
          alt="Journal Editor: drawing tools on the left, the canvas in the middle, and the journal panel with date, tags, notes, and links on the right"
          width={1440}
          height={1000}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            borderRadius: '12px',
            border: '1px solid #e8e8e5',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.10)',
          }}
        />
      </div>
    </section>
  );
}
