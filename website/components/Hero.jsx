import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb, faCookieBite } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '../config/site';

export default function Hero() {
  return (
    <section className="landing-section" style={{ textAlign: 'center', paddingTop: '6rem', paddingBottom: '5rem' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <div className="badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <FontAwesomeIcon icon={faLightbulb} style={{ color: '#c4714a', width: '13px', height: '13px' }} />
          <span>Inspired by David Goggins' Cookie Jar Concept</span>
        </div>
        <h1 className="heading-xl">
          Cookie Jar Diaries
        </h1>
        <p className="subheading-text" style={{ fontSize: '24px', fontWeight: '500', marginBottom: '1.5rem' }}>
          A visual diary for collecting your own Cookie Jars.
        </p>
        <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.7', marginBottom: '2.5rem', fontWeight: '300' }}>
          Build a timeline of your progress using simple images, notes, and links. Over time, it becomes a collection of moments that remind you how far you've come.
        </p>
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={siteConfig.author.diaryUrl} target="_blank" rel="noreferrer" className="btn-cta btn-cta-dark" style={{ padding: '12px 28px', fontSize: '15px' }}>
            Start today <FontAwesomeIcon icon={faCookieBite} style={{ color: '#c4714a', width: '18px', height: '18px' }} />
          </a>
        </div>
      </div>
    </section>
  );
}
