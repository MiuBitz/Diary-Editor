'use client';

import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCookieBite, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { siteConfig } from '../config/site';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header>
      <a href="#" className="logo" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <FontAwesomeIcon icon={faCookieBite} style={{ color: '#c4714a', width: '18px', height: '18px' }} />
        <span>Cookie Jar Diaries</span>
      </a>

      <button
        className="mobile-menu-toggle"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} style={{ width: '18px', height: '18px' }} />
      </button>

      <ul className={`nav-links-list ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <li>
          <a href="#about" className="nav-item-link" onClick={closeMenu}>About</a>
        </li>
        <li>
          <a href="#why-cookie-jar" className="nav-item-link" onClick={closeMenu}>Why Use It?</a>
        </li>
        <li>
          <a href="#features" className="nav-item-link" onClick={closeMenu}>Features</a>
        </li>
        <li>
          <a href="#how-it-works" className="nav-item-link" onClick={closeMenu}>How It Works</a>
        </li>
        <li>
          <a href="#privacy" className="nav-item-link" onClick={closeMenu}>Privacy</a>
        </li>
        <li>
          <a href="#my-diary" className="nav-item-link" onClick={closeMenu}>Live Demo</a>
        </li>
        <li>
          <a
            href={siteConfig.author.diaryUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-cta btn-cta-dark"
            style={{ padding: '6px 16px', fontSize: '13px' }}
            onClick={closeMenu}
          >
            My Diary ↗
          </a>
        </li>
      </ul>
    </header>
  );
}
