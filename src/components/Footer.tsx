import { Icon } from './Icon';
import { LogoMark } from './LogoMark';
import { mailtoUrl, navItems, site, whatsappUrl } from '../lib/site';
import './footer.css';

const footerServices = [
  'Koli & palet taşımacılığı',
  'Sanayi & kaba eşya taşımacılığı',
  'Mühürlü taşımacılık',
  'Düzenli sevkiyat & rota planı',
  'Yükleme & elleçleme koordinasyonu',
];

const footerTags = ['81 il sevkiyat', 'Mühürlü taşımacılık', 'Ticari yük odağı'];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer on-dark relative overflow-hidden">
      <div className="shell">
        <div className="footer-main">
          <div>
            <a href="#top" className="footer-brand" aria-label="Bonus Nakliyat — sayfa başına dön">
              <LogoMark className="footer-mark" />
              <span className="footer-wordmark">
                <span className="footer-name">bonus</span>
                <span className="footer-sub">NAKLİYAT</span>
              </span>
            </a>

            <p className="display footer-tagline">Yükünüz hazır, sevkiyat planlı.</p>
            <p className="footer-copy">
              Koli, palet, sanayi &amp; kaba eşya ve mühürlü taşımacılık. Türkiye&apos;nin 81 ilinde
              ticari yük sevkiyatı.
            </p>

            <ul className="footer-tags" aria-label="Öne çıkanlar">
              {footerTags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <div className="footer-cols">
            <nav aria-label="Alt menü">
              <h2 className="footer-col-title">Sayfa</h2>
              <ul>
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="footer-col-title">Hizmetler</h2>
              <ul>
                {footerServices.map((service) => (
                  <li key={service}>
                    <a href="#hizmetler">{service}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer-col-title">İletişim</h2>
              <ul>
                <li>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    <Icon name="whatsapp" size={16} />
                    WhatsApp&apos;tan yaz
                  </a>
                </li>
                <li>
                  <a href={mailtoUrl()}>
                    <Icon name="mail" size={16} />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref}>
                    <Icon name="phone" size={16} />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                    <Icon name="instagram" size={16} />
                    {site.instagramDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Bonus Nakliyat. Tüm hakları saklıdır.</p>
          <p className="footer-credit">
            Tasarım &amp; geliştirme:{' '}
            <a href="https://kayacuneyt.com" target="_blank" rel="noopener noreferrer">
              Cüneyt Kaya
            </a>
          </p>
          <a href="#top" className="footer-top" aria-label="Sayfa başına dön">
            Yukarı
            <span className="footer-top-icon" aria-hidden="true">
              <Icon name="arrow-down" size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
