import type { CSSProperties } from 'react';
import './why.css';

const stats = [
  {
    prefix: '',
    value: '81',
    suffix: '',
    unit: 'İl',
    title: 'Sevkiyat ağı',
    note: 'Şehir içi ve şehirler arası; koli, palet ve kaba yük sevkiyatı Türkiye’nin 81 iline planlanır.',
  },
  {
    prefix: '',
    value: '3',
    suffix: '',
    unit: 'Yük grubu',
    title: 'Odak alanı',
    note: 'Koli-palet, sanayi-kaba eşya ve mühürlü taşımacılık; odağımız ticari yük sevkiyatı.',
  },
  {
    prefix: '',
    value: '13',
    suffix: '+',
    unit: 'Yıl',
    title: 'Sahada',
    note: '2013’ten beri taşımacılık operasyonu içindeyiz; yükün ölçüsüne ve güzergâha göre araç planı kuruyoruz.',
  },
  {
    prefix: '',
    value: 'Net',
    suffix: '',
    unit: '',
    title: 'Operasyon netliği',
    note: 'Yükleme, istifleme veya boşaltma için ek işçilik gerekiyorsa teklif aşamasında açıkça belirtilir.',
  },
];

const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

export function WhyBonus() {
  return (
    <section id="neden-bonus" className="why" aria-labelledby="why-title">
      <div className="shell">
        <div className="why-grid">
          <div className="why-copy" data-reveal>
            <p className="eyebrow text-slate-ink">
              <span className="eyebrow-index">03</span>
              Neden Bonus?
            </p>
            <h2 id="why-title" className="display h-section mt-5 text-balance">
              Ticari yükünüz emanet,
              <br />
              <span className="text-red">süreç net.</span>
            </h2>
            <p className="why-lead">
              Bonus Nakliyat ticari yük sevkiyatına odaklanır. Koli, palet, sanayi-kaba eşya ve
              mühürlü sevkiyat işlerini; net kapsam, uygun araç ve zamanında teslim üzerinden
              yürütürüz.
            </p>

            <div className="why-ticket" aria-hidden="true">
              <span className="why-ticket-label">Not / 01</span>
              <p className="why-ticket-text">“Önce kapsam, sonra yola çıkış.”</p>
            </div>
          </div>

          <div className="why-ledger" data-reveal style={revealDelay(100)}>
            <div className="why-ledger-head" aria-hidden="true">
              <span>Bonus / operasyon</span>
              <span>Ticari yük odağı</span>
            </div>

            <dl className="why-rows">
              {stats.map((stat) => (
                <div className="why-row" key={stat.title}>
                  <dt className="why-row-term">
                    <span className="why-figure" aria-hidden="true">
                      {stat.prefix && <span className="why-figure-accent">{stat.prefix}</span>}
                      {stat.value}
                      {stat.suffix && <span className="why-figure-accent">{stat.suffix}</span>}
                    </span>
                    {stat.unit && <span className="why-unit">{stat.unit}</span>}
                    <span className="sr-only">
                      {stat.prefix}
                      {stat.value}
                      {stat.suffix} {stat.unit}
                    </span>
                  </dt>
                  <dd className="why-row-body">
                    <p className="why-row-title">{stat.title}</p>
                    <p className="why-row-note">{stat.note}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
