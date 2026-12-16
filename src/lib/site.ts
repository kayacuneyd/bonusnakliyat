/**
 * İletişim bilgileri tek noktadan yönetilir.
 *
 * Öncelik sırası:
 *   1. public/site-config.js (build sonrası dist/site-config.js)
 *      — içerik buradan okunur; sunucudaki dosyayı düzenlemek yeniden build gerektirmez.
 *   2. Bu dosyadaki `defaults` — config dosyası yoksa ya da değer geçersizse yedek.
 *
 * Telefon, WhatsApp, e-posta, Instagram ve hazır mesaj şablonu; header, hero,
 * iletişim bölümü, footer ve sağ alttaki mesaj balonundaki tüm bağlantılara
 * otomatik yansır.
 */
export type SiteConfigInput = {
  phone?: string;
  whatsappNumber?: string;
  email?: string;
  instagram?: string;
  mailSubject?: string;
  messageTemplate?: string | string[];
};

declare global {
  interface Window {
    BONUS_SITE_CONFIG?: SiteConfigInput;
  }
}

const defaults = {
  phone: '+90 545 202 66 87',
  email: 'bonusnakliyat@gmail.com',
  instagram: '@bonusnakliyat',
  mailSubject: 'Ticari yük sevkiyatı teklif talebi',
  messageTemplate: [
    'Merhaba, ticari yük sevkiyatı için bilgi almak istiyorum.',
    '',
    'Yük tipi (koli / palet / sanayi-kaba eşya):',
    'Çıkış noktası:',
    'Varış noktası:',
    'Mühürlü sevkiyat gerekli mi?:',
    'Planlanan tarih / sıklık:',
  ].join('\n'),
};

/** Boş/boşluklu ya da metin olmayan değerleri yok sayar. */
function clean(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * "0555 111 22 33", "+90 555 111 22 33", "5551112233" gibi girişleri
 * wa.me ve tel: bağlantılarının beklediği "905551112233" biçimine çevirir.
 */
function normalizePhone(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = `90${digits.slice(1)}`;
  else if (digits.length === 10 && digits.startsWith('5')) digits = `90${digits}`;
  return digits;
}

function normalizeInstagram(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/^@+/, '')
    .replace(/\/+$/, '')
    .replace(/\?.*$/, '');
}

function resolveTemplate(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    const lines = value.filter((line): line is string => typeof line === 'string');
    const joined = lines.join('\n');
    return joined.trim() ? joined : defaults.messageTemplate;
  }
  return clean(value) ?? defaults.messageTemplate;
}

const runtime = typeof window !== 'undefined' ? window.BONUS_SITE_CONFIG : undefined;

const rawPhone = clean(runtime?.phone) ?? defaults.phone;
const normalizedPhone = normalizePhone(rawPhone);
const phoneValid = normalizedPhone.length >= 10;
const phoneDisplay = phoneValid ? rawPhone : defaults.phone;
const phoneDigits = phoneValid ? normalizedPhone : normalizePhone(defaults.phone);

const rawWhatsapp = clean(runtime?.whatsappNumber);
const normalizedWhatsapp = rawWhatsapp ? normalizePhone(rawWhatsapp) : phoneDigits;
const whatsappNumber = normalizedWhatsapp.length >= 10 ? normalizedWhatsapp : phoneDigits;

const rawEmail = clean(runtime?.email);
const email = rawEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : defaults.email;

const rawInstagram = clean(runtime?.instagram);
const instagramHandle = normalizeInstagram(rawInstagram ?? defaults.instagram) || normalizeInstagram(defaults.instagram);

export const site = {
  name: 'Bonus Nakliyat',
  email,
  phoneDisplay,
  phoneHref: `tel:+${phoneDigits}`,
  whatsappNumber,
  instagramHandle,
  instagramDisplay: `@${instagramHandle}`,
  instagramUrl: `https://www.instagram.com/${instagramHandle}/`,
  mailSubject: clean(runtime?.mailSubject) ?? defaults.mailSubject,
  /** Boş mesajla tıklanınca hazır gelen şablon */
  messageTemplate: resolveTemplate(runtime?.messageTemplate),
};

export const navItems = [
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#nasil-calisir', label: 'Nasıl çalışır?' },
  { href: '#neden-bonus', label: 'Neden Bonus?' },
  { href: '#iletisim', label: 'İletişim' },
] as const;

export function whatsappUrl(message: string = site.messageTemplate): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(message: string = site.messageTemplate): string {
  return `mailto:${site.email}?subject=${encodeURIComponent(site.mailSubject)}&body=${encodeURIComponent(message)}`;
}

export const OPEN_CHAT_EVENT = 'bonus:open-chat';

/** Sayfanın herhangi bir yerinden mesaj balonunu açar. */
export function requestChat(): void {
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT));
}

/** Mesaj kutusuna yazılan notu hazır şablona ekler. */
export function messageWithNote(note: string): string {
  const cleanNote = note.trim();
  if (!cleanNote) return site.messageTemplate;
  return `Merhaba, ticari yük sevkiyatı için bilgi almak istiyorum.\n\n${cleanNote}`;
}
