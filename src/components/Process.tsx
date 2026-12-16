import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Icon } from './Icon';
import { requestChat } from '../lib/site';
import './process.css';

const steps = [
  {
    title: 'Yükü tanımlayın',
    copy: 'Koli, palet ya da sanayi-kaba eşya... Yük tipini, hacmini, çıkış ve varış noktasını WhatsApp’tan yazın ya da e-posta gönderin.',
  },
  {
    title: 'Planlayalım',
    copy: 'Yükün ölçüsüne ve güzergâha göre uygun aracı, teslim penceresini ve varsa mühür ihtiyacını netleştirelim.',
  },
  {
    title: 'Yükleyelim',
    copy: 'Belirlenen noktadan yük alınır, araca düzenli ve sabitlenmiş şekilde yüklenir. Gereken ek elleçleme kapsamı önceden teyit edilir.',
  },
  {
    title: 'Teslim edelim',
    copy: 'Mühürlü sevkiyatta mühür kontrolüyle birlikte, yük varış noktasında alıcıya veya depoya teslim edilir.',
  },
];

const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stepEls = Array.from(section.querySelectorAll<HTMLElement>('.process-step'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const apply = (progress: number) => {
      section.style.setProperty('--progress', progress.toFixed(4));
      stepEls.forEach((step, index) => {
        step.classList.toggle('is-passed', progress >= (index + 0.5) / stepEls.length);
      });
    };

    const update = () => {
      frame = 0;

      if (reducedMotion.matches) {
        apply(1);
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const raw = (viewport * 0.78 - rect.top) / (rect.height + viewport * 0.35);
      apply(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reducedMotion.addEventListener('change', onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      reducedMotion.removeEventListener('change', onScroll);
    };
  }, []);

  return (
    <section
      id="nasil-calisir"
      ref={sectionRef}
      className="process on-dark grain relative overflow-hidden"
      aria-labelledby="process-title"
    >
      <div className="shell relative z-10">
        <div className="process-head">
          <div data-reveal>
            <p className="eyebrow text-[#ffb8b8]">
              <span className="eyebrow-index">02</span>
              Nasıl çalışır?
            </p>
            <h2 id="process-title" className="display h-section mt-5 text-balance">
              Dört adımda
              <br />
              <span className="text-rose">planlı sevkiyat.</span>
            </h2>
          </div>

          <div data-reveal style={revealDelay(90)}>
            <p className="process-intro">
              Karmaşık süreç yok. Yük tipini ve çıkış-varış noktasını iletin; araç, teslim ve mühür
              planını birlikte netleştirelim.
            </p>
          </div>
        </div>

        {/* Masaüstünde adımların üzerinden geçen rota çizgisi */}
        <div className="process-track" aria-hidden="true">
          <div className="process-track-rail">
            <span className="process-track-fill" />
            <span className="process-track-truck">
              <Icon name="truck" size={17} strokeWidth={1.9} />
            </span>
          </div>
        </div>

        <ol className="process-steps">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="process-step"
              data-reveal
              style={revealDelay(60 + index * 70)}
            >
              <span className="process-step-num" aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className="display process-step-title">{step.title}</h3>
              <p className="process-step-copy">{step.copy}</p>
            </li>
          ))}
        </ol>

        <div className="process-cta" data-reveal>
          <p className="process-cta-note">
            <span className="process-cta-dot" aria-hidden="true" />
            İlk adım, yükünüzle ilgili kısa bir bilgi.
          </p>
          <button type="button" className="btn btn-white" onClick={requestChat}>
            Sevkiyatı planlayalım
            <span className="btn-icon">
              <Icon name="arrow-up-right" size={18} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
