import type { ReactNode } from "react";

function icon(paths: ReactNode) {
  return function Icon({ size = 24 }: { size?: number }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths}
      </svg>
    );
  };
}

export const ShelfIcon = icon(<><path d="M3 20h18M3 10h18" /><path d="M6 10V6h4v4M14 10V4h3v6M6 20v-5h3v5M13 20v-6h5v6" /></>);
export const VersusIcon = icon(<><path d="M4 20V9h5v11M5.5 9V6h2v3M15 20V9h5v11M16.5 9V6h2v3" /><path d="M12 5v14" strokeDasharray="1.5 3" /></>);
export const AddIcon = icon(<path d="M12 5v14M5 12h14" />);
export const WearIcon = icon(<><path d="M4 7h16v13H4zM4 11h16M8 4v4M16 4v4" /><path d="m9 15.5 2 2 4-4" /></>);
export const AccountIcon = icon(<><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1-4 4-5.5 7.5-5.5s6.5 1.5 7.5 5.5" /></>);
export const FriendsIcon = icon(<><circle cx="8.5" cy="8.5" r="3.5" /><path d="M2 19.5c.8-3.4 3.3-4.8 6.5-4.8s5.7 1.4 6.500 4.800M15.500 5.300a3.500 3.500 0 0 1 0 6.400M18 15c2.200.6 3.500 2 4 4.500" /></>);
export const SearchIcon = icon(<><circle cx="11" cy="11" r="6" /><path d="m16 16 4.5 4.5" /></>);
export const UndoIcon = icon(<path d="M9 7 4 12l5 5M4.5 12H15a5 5 0 0 1 0 10h-2" transform="translate(0 -3)" />);
export const FindIcon = icon(<><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>);

/** The logo: a nose, turned up. The same drawing as src/app/icon.svg, which has to be a plain file. */
export function SnootMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" style={{ borderRadius: size * 0.24 }}>
      <path d="M0 0h64v64H0z" fill="#ffd84a" />
      <path d="M0 0H22C20 10 22 18 28 24C34 30 42 30 48 32C55 35 55 44 48 47.5C43 50 38 49 33 50.5C29 52 28 55 29 59L30 64H0Z" fill="#1d1226" />
      <path d="M33.5 42.5C34.5 38 40 37 43.5 39.5" fill="none" stroke="#ffd84a" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
