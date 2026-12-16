import type { CSSProperties } from 'react';
import logoUrl from '../assets/logo.svg';

type LogoMarkProps = {
  className?: string;
};

/**
 * Projedeki logo.svg dosyasını currentColor ile boyayan maskeli işaret.
 * Renk için üst öğede `text-*` sınıfı yeterlidir.
 */
export function LogoMark({ className = '' }: LogoMarkProps) {
  const style = {
    '--logo-mask': `url("${logoUrl}")`,
  } as CSSProperties;

  return <span aria-hidden="true" className={`logo-mark ${className}`} style={style} />;
}
