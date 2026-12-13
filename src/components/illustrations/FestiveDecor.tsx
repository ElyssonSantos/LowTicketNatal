import React from 'react';

interface RibbonBannerProps {
  children: React.ReactNode;
  variant?: 'red' | 'green';
  className?: string;
}

/**
 * Faixa vermelha ou verde com acabamento costurado dourado,
 * inspirada nos títulos dos cards impressos da coleção.
 */
export const RibbonBanner: React.FC<RibbonBannerProps> = ({
  children,
  variant = 'red',
  className = '',
}) => (
  <div className={`ribbon-wrap ${className}`.trim()}>
    <span className={`ribbon-banner ribbon-banner--${variant} font-display`}>
      <span className="ribbon-star" aria-hidden="true">
        ★
      </span>
      <span className="ribbon-content">{children}</span>
      <span className="ribbon-star" aria-hidden="true">
        ★
      </span>
    </span>
  </div>
);
