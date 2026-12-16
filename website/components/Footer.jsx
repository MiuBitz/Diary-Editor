import React from 'react';
import { siteConfig } from '../config/site';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div>
          <strong style={{ color: '#111', fontSize: '15px', marginRight: '10px' }}>
            {siteConfig.title}
          </strong>
          © {new Date().getFullYear()} — {siteConfig.tagline}
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#how-it-works">How It Works</a>
          <a href="#features">Features</a>
          <a href={siteConfig.cookieJarUrl} target="_blank" rel="noreferrer">
            Cookie Jar Diaries ↗
          </a>
          <a href={siteConfig.repoUrl} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
