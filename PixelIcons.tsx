import React from 'react';

interface IconProps {
  className?: string;
}

export const PixelGlassesIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <rect x="1" y="4" width="9" height="8" fill="currentColor" fillOpacity="0.18" />
    <rect x="14" y="4" width="9" height="8" fill="currentColor" fillOpacity="0.18" />
    <path
      d="M1 3h9v2H2v6h7V5h1v7H1V3zm13 0h9v9h-9V3zm2 2v5h5V5h-5zM10 6h4v2h-4V6zM0 5h1v2H0V5zm23 0h1v2h-1V5z"
      fill="currentColor"
    />
    <rect x="3" y="6" width="2" height="2" fill="currentColor" />
    <rect x="16" y="6" width="2" height="2" fill="currentColor" />
  </svg>
);

export const PixelDossierIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M2 2h5v2h7v10H2V2zm2 4v6h8V6H4zm2 1h4v1H6V7zm0 2h4v1H6V9z"
      fill="currentColor"
    />
  </svg>
);

export const PixelMapIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 3h4v1h2V3h4v1h4v9h-4v-1H9v1H5v-1H1V3zm2 2v6h2V5H3zm4 1v5h2V6H7zm4-1v6h2V5h-2z"
      fill="currentColor"
    />
  </svg>
);

export const PixelInventoryIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M2 2h5v5H2V2zm7 0h5v5H9V2zM2 9h5v5H2V9zm7 0h5v5H9V9zm2-5v1h1V4h-1zM4 4v1h1V4H4zm0 7v1h1v-1H4zm7 0v1h1v-1h-1z"
      fill="currentColor"
    />
  </svg>
);

export const PixelKeyIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M3 4h5v5H6v5H4V9H3V4zm2 2v1h1V6H5zm3 1h6v2h-2v2h-2V9H8V7z"
      fill="currentColor"
    />
  </svg>
);

export const PixelCheckIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path d="M2 8h2v2h2v2H4v-2H2V8zm4 2h2V8h2V6h2V4h2v2h-2v2h-2v2H8v2H6v-2z" fill="currentColor" />
  </svg>
);

export const PixelEyeIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4 4h8v2h2v4h-2v2H4v-2H2V6h2V4zm0 2v4h8V6H4zm3 1h2v2H7V7z"
      fill="currentColor"
    />
  </svg>
);

export const PixelVolumeIcon: React.FC<IconProps & { muted?: boolean }> = ({
  className = 'w-4 h-4',
  muted = false,
}) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path d="M2 6h3l3-3v10l-3-3H2V6z" fill="currentColor" />
    {muted ? (
      <path d="M10 6h2v1h1v2h-1v1h-2V9h1V7h-1V6zm3 0h2v1h-1v2h1v1h-2V9h-1V7h1V6z" fill="currentColor" />
    ) : (
      <path d="M10 6h1v4h-1V6zm2-2h1v8h-1V4z" fill="currentColor" />
    )}
  </svg>
);

export const PixelLensIcon: React.FC<IconProps & { active?: boolean }> = ({
  className = 'w-5 h-5',
  active = false,
}) => (
  <PixelGlassesIcon
    className={`${className} ${active ? 'opacity-100' : 'opacity-90'}`}
  />
);

export const PixelBookIcon: React.FC<IconProps> = (props) => (
  <PixelDossierIcon {...props} />
);

export const PixelMindIcon: React.FC<IconProps> = (props) => (
  <PixelInventoryIcon {...props} />
);

export const PixelClueIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M4 2h6v2h2v6h-2v2H4v-2H2V4h2V2zm1 2v6h4V4H5zm6 7h2v2h2v2h-2v-2h-2v-2z"
      fill="currentColor"
    />
  </svg>
);

export const PixelHelpIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M5 3h6v2h2v3h-2v1H9v2H7V8h2V7h2V5H5v2H3V5h2V3zm2 9h2v2H7v-2z"
      fill="currentColor"
    />
  </svg>
);

export const PixelMansionCrest: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M7 1h2v2h2v2h3v9H2V5h3V3h2V1zm0 4v2h2V5H7zM4 7v5h2V9h4v3h2V7H4z"
      fill="currentColor"
    />
  </svg>
);

