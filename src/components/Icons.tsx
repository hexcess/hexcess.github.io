import type { AppId } from '../i18n/ui';

const p = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function AppIcon({ app }: { app: AppId }) {
  switch (app) {
    case 'terminal':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <rect x="1.5" y="2.5" width="13" height="11" rx="1" />
          <path d="M4 6l2.2 2L4 10" />
          <path d="M8 10.5h4" />
        </svg>
      );
    case 'about':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <path d="M4 1.5h5.5L13 5v9.5H4z" />
          <path d="M9.5 1.5V5H13" />
          <path d="M6 8h4.5M6 10.5h4.5" />
        </svg>
      );
    case 'focus':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <circle cx="8" cy="8" r="5.5" />
          <circle cx="8" cy="8" r="1.2" />
          <path d="M8 1v2.5M8 12.5V15M1 8h2.5M12.5 8H15" />
        </svg>
      );
    case 'toolchain':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <path d="M2 4.5h12M2 8h12M2 11.5h12" />
          <circle cx="5.5" cy="4.5" r="1.4" />
          <circle cx="10.5" cy="8" r="1.4" />
          <circle cx="6.5" cy="11.5" r="1.4" />
        </svg>
      );
    case 'work':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <path d="M1.5 4.5h5l1.5 2h6.5v7h-13z" />
          <path d="M1.5 4.5V3h4l1 1.5" />
        </svg>
      );
    case 'contact':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <rect x="1.5" y="3.5" width="13" height="9" rx="1" />
          <path d="M2 4.5l6 4.5 6-4.5" />
        </svg>
      );
    case 'settings':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
          <circle cx="8" cy="8" r="2.2" />
          <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M12.6 3.4l-1.4 1.4M4.8 11.2l-1.4 1.4" />
        </svg>
      );
  }
}
