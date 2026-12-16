import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { requestChat } from '../lib/site';
import './services.css';

const freightFeatures = [
  'Standart ticari koliler',
  'İstiflenebilir paletli yükler',
  'Düzenli sevkiyat planı',
];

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
              Koli, palet, kaba yük:
              <br />
              <span className="text-red">plan ona göre.</span>
            </h2>
          </div>

          <div data-reveal style={revealDelay(90)}>
            <p className="services-intro">
              Ticari yük sevkiyatına odaklanıyoruz. Koli ve paletten sanayi-kaba eşyaya, mühürlü
              sevkiyattan düzenli rotalara kadar araçlı taşımacılığı net kapsamla planlıyoruz.
            </p>
            <button type="button" className="text-link mt-5" onClick={requestChat}>
              Yükünüz için teklif alın
              <Icon name="arrow-right" size={17} />
            </button>
          </div>
        </div>

        <div className="services-grid">
          {/* 01 — Koli & palet */}
          <article className="svc-card svc-dark svc-home" data-reveal>
            <div className="svc-top">
              <span className="svc-num">01 / Koli &amp; palet</span>
              <span className="svc-chip">İstiflenebilir yük</span>
            </div>

            <div className="svc-home-main">
              <div className="min-w-0 flex-1">
                <span className="svc-icon" aria-hidden="true">
                  <Icon name="box" size={23} />
                </span>
                <h3 className="display svc-title">Koli ve palet taşımacılığı</h3>
                <p className="svc-copy">
                  Standart ticari koliler, istiflenebilir paletli yükler ve düzenli sevkiyatlar
                  için araçlı taşıma. Yükleme düzeni yük tipine göre planlanır; varışta teslim,
                  önceden netleştirilen saat aralığıyla koordine edilir.
                </p>
              </div>

              <div className="svc-route" aria-hidden="true">
                <p className="svc-route-label">Rota · çıkıştan teslime</p>
                <div className="svc-route-track">
                  <span className="svc-route-end">
                    <Icon name="building" size={20} />
                    <small>Çıkış</small>
                  </span>
                  <span className="svc-route-line">
                    <span className="svc-route-truck">
                      <Icon name="truck" size={15} strokeWidth={1.9} />
                    </span>
                  </span>
                  <span className="svc-route-end svc-route-end--dest">
                    <Icon name="pin" size={20} />
                    <small>Varış</small>
                  </span>
                </div>
              </div>
            </div>

            <ul className="svc-list" aria-label="Koli ve palet taşımacılığı kapsamı">
              {freightFeatures.map((feature) => (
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

          {/* 02 — Sanayi & kaba eşya */}
          <article className="svc-card svc-red svc-intercity" data-reveal style={revealDelay(100)}>
            <div className="svc-top">
              <span className="svc-num">02 / Sanayi &amp; kaba eşya</span>
              <span className="svc-chip">Ağır &amp; hacimli</span>
            </div>

            <div className="svc-81-wrap" aria-hidden="true">
              <span className="svc-81">81</span>
              <span className="svc-81-label">
                ilde
                <br />
                sevkiyat ağı
              </span>
            </div>

            <h3 className="display svc-title">Sanayi ve kaba eşya taşımacılığı</h3>
            <p className="svc-copy">
              Atölye ve fabrika çıkışı malzeme, ağır veya hacimli ticari ürünler ve kaba yükler
              için uygun araç ve yükleme düzeni. Yükün ölçüsü ve teslim noktası netleştirilir;
              sevkiyat buna göre planlanır.
            </p>

            <div className="svc-plates" aria-hidden="true">
              <span className="svc-plates-label">Örnek yükler</span>
              <div className="svc-plates-list">
                <span className="svc-plate">Makine &amp; aksam</span>
                <span className="svc-plate">Hacimli ambalaj</span>
                <span className="svc-plate">Atölye çıkışı</span>
              </div>
            </div>

            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Ölçülü yükleme &amp; sabitleme</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 03 — Mühürlü */}
          <article className="svc-card svc-light" data-reveal>
            <div className="svc-top">
              <span className="svc-num">03 / Mühürlü</span>
              <span className="svc-chip">Kurumsal güven</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="shield" size={23} />
            </span>
            <h3 className="display svc-title">Mühürlü taşımacılık</h3>
            <p className="svc-copy">
              Yükleme sonrası mühürlenen araçla, ticari güven gerektiren sevkiyatlar. Mühür
              teslimde birlikte kontrol edilir; yük alıcıya mühürü bozulmadan teslim edilir.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Yükleme sonrası mühür</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 04 — Düzenli sevkiyat */}
          <article className="svc-card svc-gray" data-reveal style={revealDelay(80)}>
            <div className="svc-top">
              <span className="svc-num">04 / Sevkiyat</span>
              <span className="svc-chip">81 il</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="clock" size={23} />
            </span>
            <h3 className="display svc-title">Düzenli sevkiyat &amp; rota planı</h3>
            <p className="svc-copy">
              Haftalık veya dönemsel sevkiyatlarınız için araç ve teslim takvimi. Çıkış-varış
              noktalarına göre yükler planlanır; tekrarlayan ticari yüklerde düzenli bir akış
              kurulur.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Planlı araç &amp; teslim takvimi</span>
              <span className="svc-arrow">
                <Icon name="arrow-up-right" size={18} />
              </span>
            </div>
          </article>

          {/* 05 — Yükleme & elleçleme */}
          <article className="svc-card svc-graphite" data-reveal style={revealDelay(160)}>
            <div className="svc-top">
              <span className="svc-num">05 / Operasyon</span>
              <span className="svc-chip">Net kapsam</span>
            </div>
            <span className="svc-icon" aria-hidden="true">
              <Icon name="tape" size={23} />
            </span>
            <h3 className="display svc-title">Yükleme &amp; elleçleme</h3>
            <p className="svc-copy">
              Yükleme, istifleme veya boşaltmada ek işçilik/elleçleme gerekiyorsa, işin niteliğine
              göre önceden netleştirilir. Hangi adımın araçla sevkiyata, hangisinin ek elleçlemeye
              dahil olduğu teklif aşamasında açıkça belirtilir.
            </p>
            <div className="svc-foot" aria-hidden="true">
              <span className="svc-foot-note">Teklifte net sorumluluk</span>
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
