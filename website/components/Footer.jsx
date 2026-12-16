import React from 'react';
import { siteConfig } from '../config/site';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <strong style={{ color: '#111', fontSize: '15px', marginRight: '10px' }}>
            Cookie Jar Diaries
          </strong>
          © {new Date().getFullYear()} — Preserve the moments future you will need the most.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href={siteConfig.author.diaryUrl} target="_blank" rel="noreferrer">
            Live Demo ↗
          </a>
          <a href={siteConfig.author.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
