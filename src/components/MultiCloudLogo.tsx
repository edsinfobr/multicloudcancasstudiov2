import React from 'react';

export const MULTICLOUD_ICON_SRC = '/assets/aistudio/MultiCloud_Icon_v3_b1b68eeb.png';

interface MultiCloudLogoProps {
  className?: string;
  size?: number | string;
  /**
   * If true (default), renders inside a clean white squircle frame so the transparent
   * "M" cutout and blueprint lines remain crisp on both dark and light backgrounds.
   * If false, renders the transparent PNG emblem directly.
   */
  withSquircle?: boolean;
}

export const MultiCloudLogo: React.FC<MultiCloudLogoProps> = ({
  className = 'w-9 h-9',
  size,
  withSquircle = true,
}) => {
  const style = size ? { width: size, height: size } : undefined;

  if (!withSquircle) {
    return (
      <img
        src={MULTICLOUD_ICON_SRC}
        alt="MultiCloud Canvas Studio Logo"
        draggable={false}
        className={`shrink-0 select-none object-contain ${className}`}
        style={style}
      />
    );
  }

  return (
    <div
      className={`shrink-0 select-none rounded-xl bg-gradient-to-br from-white via-slate-50 to-sky-50 ring-1 ring-slate-200/80 shadow-sm flex items-center justify-center overflow-hidden ${className}`}
      style={style}
      aria-label="MultiCloud Canvas Studio Logo"
    >
      <img
        src={MULTICLOUD_ICON_SRC}
        alt="MultiCloud Canvas Studio"
        draggable={false}
        className="w-full h-full object-contain scale-[1.22] pointer-events-none"
      />
    </div>
  );
};
