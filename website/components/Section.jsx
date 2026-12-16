import React from 'react';

export default function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section-wrapper ${className}`}>
      <div className="container">
        {(title || subtitle) && (
          <div className="section-header">
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
