import type { SVGProps } from "react";

/**
 * Line icons drawn for the projector view, so it does not lean on emoji
 * (which look different on every projector laptop).
 */
type Props = SVGProps<SVGSVGElement> & { size?: number };

function Icon({ size = 20, children, ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const FlagIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 21V4" />
    <path d="M5 4h11l-2 4 2 4H5" />
  </Icon>
);

export const BloodIcon = (p: Props) => (
  <Icon {...p}>
    <path
      d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"
      fill="currentColor"
      fillOpacity={0.25}
    />
    <path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" />
  </Icon>
);

export const PeopleIcon = (p: Props) => (
  <Icon {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4" />
    <path d="M16 4.9a3.2 3.2 0 0 1 0 6.2" />
    <path d="M18 14.9c1.6.7 2.7 2.4 3 5.1" />
  </Icon>
);

export const ExpandIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </Icon>
);

export const ScreenIcon = (p: Props) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
    <path d="m10 8 4 2-4 2Z" fill="currentColor" />
  </Icon>
);

export const ArrowIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

export const ChartIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M4 20h16" />
    <path d="M7 16v-5M12 16V6M17 16v-8" />
  </Icon>
);

export const SnowIcon = (p: Props) => (
  <Icon {...p}>
    <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
    <path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2" />
  </Icon>
);

/** The Cybervalue CTF emblem: a shield with a flag cut out of it. */
export function CtfEmblem({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className="ctf-emblem"
    >
      <defs>
        <linearGradient id="ctf-emblem-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a68bff" />
          <stop offset="1" stopColor="#5a2fe0" />
        </linearGradient>
        <linearGradient id="ctf-emblem-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M32 3 56 12v18c0 15-10 26-24 31C18 56 8 45 8 30V12Z"
        fill="url(#ctf-emblem-fill)"
      />
      <path
        d="M32 3 56 12v18c0 15-10 26-24 31C18 56 8 45 8 30V12Z"
        fill="none"
        stroke="url(#ctf-emblem-edge)"
        strokeWidth="2"
      />
      <path
        d="M23 47V17"
        stroke="#0b0b10"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M25 18c5-3 9 2 14-1s7-1 7-1v14s-2-2-7 1-9-2-14 1Z"
        fill="#0b0b10"
      />
      <circle cx="41" cy="43" r="3.2" fill="#2fbf8f" />
    </svg>
  );
}
