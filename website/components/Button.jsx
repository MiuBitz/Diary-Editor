import React from 'react';

export default function Button({ children, variant = 'primary', href, onClick, className = '', ...props }) {
  const baseClass = `btn btn-${variant} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={baseClass} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass} {...props}>
      {children}
    </button>
  );
}
