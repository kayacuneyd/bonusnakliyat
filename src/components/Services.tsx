import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { requestChat } from '../lib/site';
import './services.css';

const homeFeatures = ['Paketleme & ambalaj', 'Mobilya söküm–montaj', 'Sigortalı taşıma'];

const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

export function Services() {
  return (
    <section id="hizmetler" className="services" aria-labelledby="services-title">
      <div className="shell">
        <div className="services-head">
          <div data-reveal>
            <p className="eyebrow text-slate-ink">
              <span className="eyebrow-index">01</span>
              Hizmetler
            </p>
            <h2 id="services-title" className="display h-section mt-5 text-balance">
              Bir koli de olsa,
              <br />
              <span className="text-cobalt">koca bir ev de olsa.</span>
            </h2>
          </div>

          <div data-reveal style={revealDelay(90)}>
            <p className="services-intro">
              Evden eve, şehirler arası ya da tek parça... Türkiye&apos;nin 81 ilinde yanınızdayız.
              Paketleme, taşıma ve montajı tek elden hallediyoruz.
            </p>
            <button type="button" className="text-link mt-5" onClick={requestChat}>
              Aklınızdaki işi anlatın
              <Icon name="arrow-right" size={17} />
            </button>
          </div>
        </div>

        <div className="services-grid">
          {/* 01 — Evden eve */}
          <article className="svc-card svc-dark svc-home" data-reveal>
            <div className="svc-top">
              <span className="svc-num">01 / Evden eve</span>
              <span className="svc-chip">Kapıdan kapıya</span>
            </div>

            <div className="svc-home-main">
              <div className="min-w-0 flex-1">
                <span className="svc-icon" aria-hidden="true">
                  <Icon name="home" size={23} />
                </span>
                <h3 className="display svc-title">Evden eve nakliyat</h3>
                <p className="svc-copy">
                  Eşyalarınızı özenle paketliyor, güvenle taşıyor ve yeni evinizde kuruyoruz. Eski
                  kapınızdan çıkış, yeni kapınıza yerleşme; tek ekip, tek plan.
                </p>
              </div>

              <div className="svc-route" aria-hidden="true">
                <p className="svc-route-label">Rota · kapıdan kapıya</p>
                <div className="svc-route-track">
                  <span className="svc-route-end">
                    <Icon name="home" size={20} />
                    <small>Eski ev</small>
                  </span>
                  <span className="svc-route-line">
                    <span className="svc-route-truck">
                      <Icon name="truck" size={15} strokeWidth={1.9} />
                    </span>
                  </span>
                  <span className="svc-route-end svc-route-end--dest">
                    <Icon name="home" size={20} />
                    <small>Yeni ev</small>
                  </span>
                </div>
              </div>
            </div>

            <ul className="svc-list" aria-label="Evden eve nakliyat kapsamı">
              {homeFeatures.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={13} strokeWidth={2.3} />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Şehir içi &amp; şehirler arası</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 02 — Şehirler arası */}
          <article className="svc-card svc-blue svc-intercity" data-reveal style={revealDelay(100)}>
            <div className="svc-top">
              <span className="svc-num">02 / Şehirler arası</span>
              <span className="svc-chip">Tüm Türkiye</span>
            </div>

            <div className="svc-81-wrap" aria-hidden="true">
              <span className="svc-81">81</span>
              <span className="svc-81-label">
                ilin
                <br />
                tamamına
              </span>
            </div>

            <h3 className="display svc-title">Şehirler arası nakliyat</h3>
            <p className="svc-copy">
              Şehir içi ya da şehirler arası; Türkiye&apos;nin 81 iline evden eve ve parça eşya
              taşıma. Nereden kalkarsanız kalkın, kapınızdan alır yeni kapınıza teslim ederiz.
            </p>

            <div className="svc-plates" aria-hidden="true">
              <span className="svc-plates-label">Örnek rotalar</span>
              <div className="svc-plates-list">
                <span className="svc-plate">
                  34 <Icon name="arrow-right" size={13} /> 06
                </span>
                <span className="svc-plate">
                  35 <Icon name="arrow-right" size={13} /> 65
                </span>
                <span className="svc-plate">
                  61 <Icon name="arrow-right" size={13} /> 07
                </span>
              </div>
            </div>

            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Kapınızdan kapınıza</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 03 — Ofis */}
          <article className="svc-card svc-light" data-reveal>
            <div className="svc-top">
              <span className="svc-num">03 / Ofis</span>
              <span className="svc-chip">Planlı taşıma</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="building" size={23} />
            </span>
            <h3 className="display svc-title">Ofis &amp; iş yeri taşıma</h3>
            <p className="svc-copy">
              Dosyalar, ekipmanlar ve mobilyalar... İş akışınızı aksatmayan bir programla yeni
              ofisinize taşıyalım.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Düzenli &amp; planlı</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 04 — Parça eşya */}
          <article className="svc-card svc-gray" data-reveal style={revealDelay(80)}>
            <div className="svc-top">
              <span className="svc-num">04 / Parça</span>
              <span className="svc-chip">Az eşya</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="box" size={23} />
            </span>
            <h3 className="display svc-title">Parça eşya taşıma</h3>
            <p className="svc-copy">
              Tek bir koltuk, buzdolabı ya da birkaç koli... Az eşyanız varsa boşuna büyük araç
              tutmayın; diğer yüklerle birleştirip maliyeti düşürelim.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Küçük yük, düzgün iş</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 05 — Paketleme & montaj */}
          <article className="svc-card svc-graphite" data-reveal style={revealDelay(160)}>
            <div className="svc-top">
              <span className="svc-num">05 / Paketleme</span>
              <span className="svc-chip">Anahtar teslim</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="tape" size={23} />
            </span>
            <h3 className="display svc-title">Paketleme &amp; montaj</h3>
            <p className="svc-copy">
              Koli, bant, balonlu naylon ve doğru ambalaj bizden. İsterseniz mobilyalarınızın
              sökümünü ve yeni evde montajını da ekibimiz yapar.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Kırılacaklara ayrı özen</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
