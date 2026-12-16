import React from 'react';
import { siteConfig } from '../config/site';

export default function Navigation() {
  return (
    <nav>
      <ul className="nav-list">
        {siteConfig.navLinks.map((item) => (
          <li key={item.href}>
            <a href={item.href} className="nav-link">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
