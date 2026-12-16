import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { TruckScene } from './TruckScene';
import { mailtoUrl, whatsappUrl } from '../lib/site';
import './hero.css';

const highlights = ['81 ilin tamamına hizmet', 'Sigortalı taşıma', 'Montaj & demontaj'];

export function Hero() {
  return (
    <section id="top" className="hero on-dark grain relative overflow-hidden bg-ink text-white">
      <div className="hero-backdrop" aria-hidden="true" />

      <div className="shell relative z-10 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 xl:pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-3">
          <div className="lg:col-span-7 xl:col-span-7" data-reveal>
            <p className="eyebrow text-[#a9b9d8]">
              <span className="eyebrow-index">81</span>
              <span>Evden eve &amp; şehirler arası nakliyat</span>
            </p>

            <h1 className="display hero-title mt-6">
              Taşınmak
              <br />
              <span className="hero-title-blue">yorucu olmak</span>
              <br />
              zorunda değil.
            </h1>

            <p className="hero-lead mt-6 max-w-[35rem] text-pretty">
              Kolisi, bandı, montajı, yolu... Hepsini biz hallederiz. Siz hangi gün taşınacağınızı
              söyleyin; yeni evinizin ilk kahvesine odaklanın.
            </p>

            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cobalt w-full sm:w-auto"
              >
                <Icon name="whatsapp" size={19} />
                WhatsApp&apos;tan yaz
                <span className="btn-icon">
                  <Icon name="arrow-up-right" size={18} />
                </span>
              </a>
              <a href={mailtoUrl()} className="btn btn-ghost-dark w-full sm:w-auto">
                <Icon name="mail" size={19} />
                E-posta gönder
                <span className="btn-icon">
                  <Icon name="arrow-up-right" size={18} />
                </span>
              </a>
            </div>

            <ul className="hero-points mt-8 flex flex-wrap gap-x-6 gap-y-2.5" aria-label="Öne çıkanlar">
              {highlights.map((item) => (
                <li key={item}>
                  <span className="hero-point-icon" aria-hidden="true">
                    <Icon name="check" size={11} strokeWidth={2.4} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-visual relative lg:col-span-5"
            data-reveal
            style={{ '--reveal-delay': '130ms' } as CSSProperties}
          >
            <TruckScene />

            <div className="hero-stamp" aria-hidden="true">
              <svg className="hero-stamp-ring" viewBox="0 0 120 120">
                <defs>
                  <path
                    id="hero-stamp-path"
                    d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className="hero-stamp-text">
                  <textPath href="#hero-stamp-path" startOffset="0">
                    EVDEN EVE • ŞEHİRLER ARASI • 81 İL •
                  </textPath>
                </text>
              </svg>
              <span className="hero-stamp-center">
                <Icon name="arrow-down" size={18} strokeWidth={2} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-ruler" aria-hidden="true" />
    </section>
  );
}
