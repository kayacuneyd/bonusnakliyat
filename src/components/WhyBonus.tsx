import type { CSSProperties } from 'react';
import './why.css';

const stats = [
  {
    prefix: '',
    value: '10',
    suffix: '+',
    unit: 'Yıl',
    title: 'Yol tecrübesi',
    note: '2013’ten beri direksiyondayız; taşınma gününün telaşını ve neyin özen istediğini iyi biliriz.',
  },
  {
    prefix: '',
    value: '81',
    suffix: '',
    unit: 'İl',
    title: 'Hizmet ağı',
    note: 'Şehir içi, şehirler arası... Türkiye’nin dört bir yanına evden eve ve parça eşya taşıma.',
  },
  {
    prefix: '',
    value: '500',
    suffix: '+',
    unit: '',
    title: 'Mutlu müşteri',
    note: 'Yeni adresine güvenle yerleşen aileler ve işletmeler. En güzel referansımız, tavsiye üzerine gelenler.',
  },
  {
    prefix: '%',
    value: '100',
    suffix: '',
    unit: '',
    title: 'Sigortalı taşıma',
    note: 'Eşyanız yolda güvence altında. Siz yeni evinizi düşünün, gerisi bizde.',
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
              Eşyanız emanet,
              <br />
              <span className="text-cobalt">içiniz rahat.</span>
            </h2>
            <p className="why-lead">
              2013’ten bu yana insanların evini, ofisini yeni bir başlangıca taşıyoruz. İşimizin
              özünde tek bir şey var: sizin evinize gösterdiğiniz özenin aynısını eşyanıza
              göstermek.
            </p>

            <div className="why-ticket" aria-hidden="true">
              <span className="why-ticket-label">Not / 01</span>
              <p className="why-ticket-text">“Eşya değil, ev taşıyoruz.”</p>
            </div>
          </div>

          <div className="why-ledger" data-reveal style={revealDelay(100)}>
            <div className="why-ledger-head" aria-hidden="true">
              <span>Bonus / rakamlarla</span>
              <span>2013’ten beri</span>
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
