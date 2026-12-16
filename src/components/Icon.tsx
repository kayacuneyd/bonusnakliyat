import type { ReactNode, SVGProps } from 'react';

export type IconName =
  | 'arrow-up-right'
  | 'arrow-right'
  | 'arrow-down'
  | 'arrow-left'
  | 'whatsapp'
  | 'mail'
  | 'phone'
  | 'chat'
  | 'close'
  | 'menu'
  | 'check'
  | 'home'
  | 'truck'
  | 'building'
  | 'box'
  | 'tape'
  | 'shield'
  | 'clock'
  | 'pin'
  | 'asterisk'
  | 'send'
  | 'plus'
  | 'instagram';

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  size?: number;
};

const strokePaths: Record<string, ReactNode> = {
  'arrow-up-right': (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  'arrow-right': (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  'arrow-left': (
    <>
      <path d="M20 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  'arrow-down': (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  chat: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-1.8 2.2a.4.4 0 0 1-.7-.26V11.5A7.5 7.5 0 0 1 10 4h2.5A7.5 7.5 0 0 1 20 11.5Z" />
      <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  menu: (
    <>
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.8 7 8.2 6 8.2-6" />
    </>
  ),
  phone: (
    <path d="M8.6 4.5 6.2 4A2 2 0 0 0 4 5.9c0 7.3 6.8 14.1 14.1 14.1a2 2 0 0 0 1.9-2.2l-.5-2.4a1.5 1.5 0 0 0-1.3-1.2l-2.4-.3a1.5 1.5 0 0 0-1.4.6l-.9 1.2a11.8 11.8 0 0 1-4.4-4.4l1.2-.9a1.5 1.5 0 0 0 .6-1.4l-.3-2.4a1.5 1.5 0 0 0-1.2-1.3Z" />
  ),
  home: (
    <>
      <path d="m3.5 10.8 8.5-7 8.5 7" />
      <path d="M5.5 9.3V20h13V9.3" />
      <path d="M9.7 20v-5.6h4.6V20" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v9h-11z" />
      <path d="M13.5 9.5h3.7l3.3 3.4v2.6h-7z" />
      <circle cx="6.5" cy="17" r="1.8" />
      <circle cx="16.7" cy="17" r="1.8" />
      <path d="M8.3 17h6.6M2.5 17h2.2" />
    </>
  ),
  building: (
    <>
      <path d="M4 20V6.5L13 4v16" />
      <path d="M13 9.5h6.5V20" />
      <path d="M2.5 20h19" />
      <path d="M7.5 8.5h2M7.5 12h2M7.5 15.5h2M16 13h1M16 16.3h1" />
    </>
  ),
  box: (
    <>
      <path d="m12 3 8 4.3v9.4L12 21l-8-4.3V7.3z" />
      <path d="m4.3 7.5 7.7 4.2 7.7-4.2" />
      <path d="M12 11.7V21" />
      <path d="m8 5.2 8 4.3v3.2" />
    </>
  ),
  tape: (
    <>
      <rect x="3" y="7" width="18" height="10" rx="3" />
      <path d="M7 7v10M17 7v10" />
      <path d="M10.5 12h3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.6-7 9.4-4.2-1.8-7-5.1-7-9.4V6z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.2 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15.8 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </>
  ),
  asterisk: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
    </>
  ),
  send: (
    <>
      <path d="M20.5 3.5 9.8 14.2" />
      <path d="m20.5 3.5-6.8 17-3.9-6.3-6.3-3.9z" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
};

export function Icon({ name, size = 24, className, ...rest }: IconProps) {
  if (name === 'whatsapp') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
        className={className}
        {...rest}
      >
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.97 1-3.63-.24-.37a9.77 9.77 0 0 1-1.5-5.22c0-5.4 4.4-9.8 9.82-9.8a9.75 9.75 0 0 1 6.94 2.88 9.75 9.75 0 0 1 2.87 6.94c0 5.4-4.4 9.81-9.8 9.81Zm8.34-18.15A11.7 11.7 0 0 0 12.04 0C5.57 0 .3 5.27.3 11.74c0 2.07.54 4.09 1.57 5.87L.2 24l6.54-1.71a11.7 11.7 0 0 0 5.3 1.27h.01c6.47 0 11.74-5.27 11.74-11.74 0-3.14-1.22-6.09-3.44-8.3Z" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {strokePaths[name]}
    </svg>
  );
}
