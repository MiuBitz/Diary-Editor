'use client';

import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenNib, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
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
        <FontAwesomeIcon icon={faPenNib} style={{ color: '#c4714a', width: '18px', height: '18px' }} />
        <span>{siteConfig.title}</span>
      </a>

      <button
        className="mobile-menu-toggle"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        <FontAwesomeIcon icon={isMobileMenuOpen ? faXmark : faBars} style={{ width: '18px', height: '18px' }} />
      </button>

      <ul className={`nav-links-list ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        {siteConfig.navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="nav-item-link" onClick={closeMenu}>{link.label}</a>
          </li>
        ))}
        <li>
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-cta btn-cta-dark"
            style={{ padding: '6px 16px', fontSize: '13px' }}
            onClick={closeMenu}
          >
            GitHub ↗
          </a>
        </li>
      </ul>
    </header>
  );
}
