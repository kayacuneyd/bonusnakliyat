import logoUrl from '../assets/logo.svg';

type LogoMarkProps = {
  className?: string;
};

/** Yeni Bonus kafa amblemli nakliye kamyonu logosu. */
export function LogoMark({ className = '' }: LogoMarkProps) {
  return (
    <span aria-hidden="true" className={`logo-mark ${className}`}>
      <img src={logoUrl} alt="" width={512} height={288} decoding="async" />
    </span>
  );
}
