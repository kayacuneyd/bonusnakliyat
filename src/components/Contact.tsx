import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { LogoMark } from './LogoMark';
import { mailtoUrl, site, whatsappUrl } from '../lib/site';
import './contact.css';

const checklist = [
  { title: 'Nereden → Nereye', note: 'İl ve ilçe yeterli' },
  { title: 'Hangi gün?', note: 'Esnek bir tarih de olur' },
  { title: 'Eşyanın durumu', note: 'Kaç odalı, asansör var mı?' },
  { title: 'Adınız & telefonunuz', note: 'Size dönüş yapabilelim' },
];

export function Contact() {
  return (
    <section id="iletisim" className="contact on-blue grain relative overflow-hidden" aria-labelledby="contact-title">
      <div className="contact-ghost" aria-hidden="true">
        <LogoMark className="contact-ghost-mark" />
      </div>

      <div className="shell relative z-10">
        <div className="contact-grid">
          <div data-reveal>
            <p className="eyebrow text-white">
              <span className="eyebrow-index contact-index">04</span>
              İletişim
            </p>

            <h2 id="contact-title" className="display h-section contact-title mt-5 text-balance">
              Bir koli bile olsa,
              <br />
              <span className="contact-title-ink">bir konuşalım.</span>
            </h2>

            <p className="contact-lead">
              Taşınma tarihiniz belli mi, yoksa sadece fikir mi soruyorsunuz? İkisi de olur.
              WhatsApp&apos;tan yazın ya da e-posta gönderin; en kısa sürede dönüş yapalım.
            </p>

            <div className="contact-actions">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action contact-action--white"
              >
                <span className="contact-action-icon" aria-hidden="true">
                  <Icon name="whatsapp" size={24} />
                </span>
                <span className="contact-action-body">
                  <span className="contact-action-label">WhatsApp&apos;tan yaz</span>
                  <span className="contact-action-sub">Hazır şablonla açılır, siz doldurun</span>
                </span>
                <span className="contact-action-arrow" aria-hidden="true">
                  <Icon name="arrow-up-right" size={20} />
                </span>
              </a>

              <a href={mailtoUrl()} className="contact-action contact-action--ghost">
                <span className="contact-action-icon" aria-hidden="true">
                  <Icon name="mail" size={23} />
                </span>
                <span className="contact-action-body">
                  <span className="contact-action-label">E-posta gönder</span>
                  <span className="contact-action-sub">{site.email}</span>
                </span>
                <span className="contact-action-arrow" aria-hidden="true">
                  <Icon name="arrow-up-right" size={20} />
                </span>
              </a>
            </div>

            <p className="contact-phone">
              Telefonla konuşmak isterseniz:{' '}
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </p>
          </div>

          <aside
            className="contact-slip"
            aria-label="Hızlı teklif için mesajınızda bulunması iyi olan bilgiler"
            data-reveal
            style={{ '--reveal-delay': '120ms' } as CSSProperties}
          >
            <div className="contact-slip-head" aria-hidden="true">
              <span>Hızlı teklif için</span>
              <span>BN—81</span>
            </div>
            <p className="contact-slip-title">Mesajınızda şunlar olsun</p>

            <ol className="contact-slip-list">
              {checklist.map((item, index) => (
                <li key={item.title}>
                  <span className="contact-slip-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="contact-slip-body">
                    <strong>{item.title}</strong>
                    <small>{item.note}</small>
                  </span>
                </li>
              ))}
            </ol>

            <div className="contact-slip-foot">
              <div className="contact-barcode" aria-hidden="true" />
              <p>İki satır da yeter; gerisini biz sorarız.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
