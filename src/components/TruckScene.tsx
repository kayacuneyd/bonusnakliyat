import { useEffect, useRef } from 'react';
import './truck-scene.css';

/**
 * Hero bölümündeki 2D nakliye sahnesi.
 * Tamamı SVG + CSS ile çizilir; hareket eden tek parça JavaScript,
 * fare/organik hareket için küçük bir parallax dinleyicisidir.
 */
export function TruckScene() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        stage.style.setProperty('--px', Math.max(-1, Math.min(1, x * 2)).toFixed(3));
        stage.style.setProperty('--py', Math.max(-1, Math.min(1, y * 2)).toFixed(3));
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      stage.style.setProperty('--px', '0');
      stage.style.setProperty('--py', '0');
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className="truck-stage">
      <svg
        className="truck-svg"
        viewBox="0 0 720 560"
        role="img"
        aria-labelledby="truck-scene-title truck-scene-desc"
      >
        <title id="truck-scene-title">Yeni adresine doğru yola çıkan nakliye kamyonu</title>
        <desc id="truck-scene-desc">
          Mavi bir gökyüzü çemberinin önünde, üzerinde BONUS NAKLİYAT yazan gri ve mavi bir
          kamyon, 81 il tabelasının bulunduğu yolda ilerliyor.
        </desc>

        <defs>
          <clipPath id="ts-disc-clip">
            <circle cx="468" cy="238" r="200" />
          </clipPath>
          <linearGradient id="ts-disc" x1="300" y1="70" x2="636" y2="430" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#3f78ff" />
            <stop offset="1" stopColor="#1e4dcc" />
          </linearGradient>
          <linearGradient id="ts-road" x1="0" y1="398" x2="0" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#111927" />
            <stop offset="1" stopColor="#07090d" />
          </linearGradient>
          <linearGradient id="ts-cab" x1="346" y1="90" x2="520" y2="206" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4279ff" />
            <stop offset="1" stopColor="#2457e6" />
          </linearGradient>
          <pattern id="ts-dots" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#ffffff" />
          </pattern>
        </defs>

        {/* Uzak katman: bulutlar ve mavi gökyüzü çemberi */}
        <g className="ts-far">
          <g className="ts-cloud ts-cloud-a" fill="#b8c8e4" opacity="0.42">
            <rect x="50" y="64" width="88" height="16" rx="8" />
            <rect x="72" y="52" width="42" height="16" rx="8" />
          </g>
          <g className="ts-cloud ts-cloud-b" fill="#c7d4ea" opacity="0.32">
            <rect x="610" y="70" width="72" height="14" rx="7" />
            <rect x="634" y="59" width="34" height="14" rx="7" />
          </g>

          <circle cx="468" cy="238" r="200" fill="url(#ts-disc)" />
          <g clipPath="url(#ts-disc-clip)">
            <circle
              cx="468"
              cy="238"
              r="158"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.2"
              strokeWidth="1.5"
              strokeDasharray="3 9"
            />
            <rect x="260" y="222" width="420" height="180" fill="url(#ts-dots)" opacity="0.2" />
          </g>
        </g>

        {/* Orta katman: şehir silüetleri */}
        <g className="ts-mid">
          <g className="ts-skyline">
            <rect x="4" y="252" width="52" height="146" fill="#111a29" />
            <rect x="60" y="308" width="46" height="90" fill="#162237" />
            <rect x="110" y="222" width="40" height="176" fill="#101927" />
            <rect x="154" y="290" width="74" height="108" fill="#152136" />

            <g fill="#4268b0" opacity="0.88">
              <rect x="14" y="266" width="6" height="8" />
              <rect x="28" y="266" width="6" height="8" />
              <rect x="42" y="266" width="6" height="8" />
              <rect x="14" y="284" width="6" height="8" />
              <rect x="42" y="284" width="6" height="8" />
              <rect x="14" y="302" width="6" height="8" />
              <rect x="28" y="302" width="6" height="8" />
              <rect x="120" y="240" width="6" height="8" />
              <rect x="134" y="240" width="6" height="8" />
              <rect x="120" y="258" width="6" height="8" />
              <rect x="134" y="258" width="6" height="8" />
              <rect x="168" y="306" width="7" height="8" />
              <rect x="184" y="306" width="7" height="8" />
              <rect x="200" y="306" width="7" height="8" />
              <rect x="168" y="324" width="7" height="8" />
              <rect x="200" y="324" width="7" height="8" />
            </g>

            <rect x="552" y="224" width="44" height="174" fill="#0b1730" />
            <rect x="600" y="184" width="42" height="214" fill="#0a1327" />
            <rect x="646" y="252" width="38" height="146" fill="#0c1832" />
            <rect x="688" y="292" width="32" height="106" fill="#122036" />

            <g fill="#7da2ff">
              <rect x="610" y="200" width="6" height="8" />
              <rect x="624" y="200" width="6" height="8" />
              <rect x="610" y="218" width="6" height="8" />
              <rect x="624" y="218" width="6" height="8" />
              <rect x="610" y="236" width="6" height="8" />
              <rect x="624" y="236" width="6" height="8" />
              <rect x="610" y="254" width="6" height="8" />
              <rect x="624" y="254" width="6" height="8" />
              <rect x="562" y="240" width="6" height="8" />
              <rect x="576" y="240" width="6" height="8" />
              <rect x="562" y="258" width="6" height="8" />
              <rect x="576" y="258" width="6" height="8" />
              <rect x="656" y="268" width="6" height="8" />
              <rect x="670" y="268" width="6" height="8" />
              <rect x="656" y="286" width="6" height="8" />
              <rect x="670" y="286" width="6" height="8" />
            </g>
          </g>

          {/* 81 il yol tabelası */}
          <g className="ts-sign">
            <ellipse cx="657" cy="401" rx="25" ry="4" fill="#02040a" opacity="0.55" />
            <rect x="653" y="338" width="8" height="62" rx="2" fill="#33445e" />
            <g className="ts-sign-plate">
              <rect x="620" y="266" width="74" height="74" rx="10" fill="#eef2f8" />
              <rect
                x="626"
                y="272"
                width="62"
                height="62"
                rx="6"
                fill="none"
                stroke="#2d63f5"
                strokeWidth="2.5"
              />
              <text x="657" y="306" textAnchor="middle" className="ts-sign-num">
                81
              </text>
              <text x="657" y="324" textAnchor="middle" className="ts-sign-sub">
                İL
              </text>
            </g>
          </g>
        </g>

        {/* Yol */}
        <g className="ts-road">
          <rect x="0" y="398" width="720" height="162" fill="url(#ts-road)" />
          <rect x="0" y="398" width="720" height="3" fill="#2a3850" />
          <line
            className="ts-lane"
            x1="0"
            y1="472"
            x2="720"
            y2="472"
            stroke="#40536f"
            strokeWidth="5"
            strokeDasharray="38 34"
          />
          <line x1="0" y1="543" x2="720" y2="543" stroke="#1c2737" strokeWidth="1.5" strokeDasharray="2 10" />
          <ellipse cx="334" cy="402" rx="258" ry="11" fill="#02040a" opacity="0.6" />
        </g>

        {/* Hız çizgileri */}
        <g className="ts-speed" fill="none" strokeLinecap="round">
          <line className="ts-speed-1" x1="20" y1="226" x2="60" y2="226" stroke="#8fb0ff" strokeWidth="4" />
          <line className="ts-speed-2" x1="34" y1="266" x2="58" y2="266" stroke="#486499" strokeWidth="4" />
          <line className="ts-speed-3" x1="10" y1="318" x2="52" y2="318" stroke="#2d63f5" strokeWidth="4" />
        </g>

        {/* Kamyon */}
        <g className="ts-truck" transform="translate(70 106)">
          <g fill="#8190a7">
            <circle className="ts-puff ts-puff-1" cx="-2" cy="214" r="8" />
            <circle className="ts-puff ts-puff-2" cx="-2" cy="214" r="8" />
            <circle className="ts-puff ts-puff-3" cx="-2" cy="214" r="8" />
          </g>

          <g className="ts-body">
            {/* Şasi ve alt ekipmanlar */}
            <rect x="12" y="204" width="508" height="18" rx="4" fill="#0d141f" />
            <rect x="-2" y="214" width="20" height="7" rx="3.5" fill="#6a778c" />
            <rect x="232" y="222" width="118" height="8" rx="4" fill="#1a2434" />
            <rect x="358" y="222" width="62" height="19" rx="9.5" fill="#9ca9bd" />
            <path d="M376 222v19M392 222v19" stroke="#76859d" strokeWidth="2" />

            {/* Kasa */}
            <rect x="8" y="34" width="332" height="170" rx="8" fill="#eaedf4" />
            <rect x="8" y="34" width="332" height="12" rx="6" fill="#ffffff" opacity="0.65" />
            <path d="M8 174H340V196Q340 204 332 204H16Q8 204 8 196Z" fill="#2d63f5" />

            <text x="34" y="123" className="ts-brand" fill="#0a0e16">
              BONUS
            </text>
            <text x="39" y="146" className="ts-brand-sub" fill="#4a566b">
              NAKLİYAT
            </text>

            <g>
              <rect x="42" y="54" width="96" height="28" rx="14" fill="#0b1220" />
              <circle cx="57" cy="68" r="3.5" fill="#7da2ff" />
              <text x="67" y="72.5" className="ts-tag" fill="#e9eef6">
                81 İL
              </text>
            </g>

            <g fill="none" stroke="#2d63f5" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M306 78V58M300 64l6-6 6 6" />
              <path d="M320 78V58M314 64l6-6 6 6" />
            </g>

            <path d="M330 50V168" stroke="#bcc6d6" strokeWidth="2" strokeDasharray="2 5" />
            <circle cx="24" cy="48" r="2" fill="#b3bfd1" />
            <circle cx="324" cy="48" r="2" fill="#b3bfd1" />

            <text x="38" y="193" className="ts-band-text" fill="#ffffff">
              EVDEN EVE · ŞEHİRLER ARASI
            </text>
            <path
              d="M300 188h20m-7-6 7 6-7 6"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Kabin */}
            <path
              d="M346 108Q346 90 364 90H416Q432 90 442 103L464 136H493Q511 140 517 156Q520 164 520 172V196Q520 204 512 204H346Z"
              fill="url(#ts-cab)"
            />
            <path d="M376 102H414Q425 102 431 112L449 137H376Z" fill="#091120" />
            <path d="M385 106H397L383 133H378Z" fill="#35507e" opacity="0.75" />
            <path d="M405 106H411L397 133H391Z" fill="#35507e" opacity="0.4" />

            <rect x="362" y="142" width="96" height="58" rx="4" fill="none" stroke="#1a49c4" strokeWidth="2" />
            <rect x="437" y="149" width="17" height="5" rx="2.5" fill="#0a1220" />

            <path d="M454 110H467" stroke="#0a1220" strokeWidth="3" strokeLinecap="round" />
            <rect x="464" y="100" width="13" height="24" rx="4" fill="#0c1422" />

            <path d="M468 184H516Q520 184 520 190V196Q520 204 512 204H468Z" fill="#0c1422" />
            <rect x="496" y="157" width="20" height="19" rx="5" fill="#f4f7ff" />
            <rect x="499" y="160" width="14" height="5" rx="2.5" fill="#ffffff" />
            <path d="M484 190h24M484 195h24" stroke="#2c3d59" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Tekerlekler */}
          <g transform="translate(100 250)">
            <g className="ts-wheel">
              <circle r="42" fill="#070b12" />
              <circle r="22" fill="#d4dbe7" />
              <g stroke="#637089" strokeWidth="5" strokeLinecap="round">
                <line y1="-9" y2="-18" />
                <line y1="-9" y2="-18" transform="rotate(72)" />
                <line y1="-9" y2="-18" transform="rotate(144)" />
                <line y1="-9" y2="-18" transform="rotate(216)" />
                <line y1="-9" y2="-18" transform="rotate(288)" />
              </g>
              <circle r="6.5" fill="#2d63f5" />
            </g>
            <circle r="42" fill="none" stroke="#1b2434" strokeWidth="3" />
            <path
              d="M-31-28A42 42 0 0 1 8-41"
              fill="none"
              stroke="#33435c"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          <g transform="translate(188 250)">
            <g className="ts-wheel">
              <circle r="42" fill="#070b12" />
              <circle r="22" fill="#d4dbe7" />
              <g stroke="#637089" strokeWidth="5" strokeLinecap="round">
                <line y1="-9" y2="-18" />
                <line y1="-9" y2="-18" transform="rotate(72)" />
                <line y1="-9" y2="-18" transform="rotate(144)" />
                <line y1="-9" y2="-18" transform="rotate(216)" />
                <line y1="-9" y2="-18" transform="rotate(288)" />
              </g>
              <circle r="6.5" fill="#2d63f5" />
            </g>
            <circle r="42" fill="none" stroke="#1b2434" strokeWidth="3" />
            <path
              d="M-31-28A42 42 0 0 1 8-41"
              fill="none"
              stroke="#33435c"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>

          <g transform="translate(456 250)">
            <g className="ts-wheel">
              <circle r="42" fill="#070b12" />
              <circle r="22" fill="#d4dbe7" />
              <g stroke="#637089" strokeWidth="5" strokeLinecap="round">
                <line y1="-9" y2="-18" />
                <line y1="-9" y2="-18" transform="rotate(72)" />
                <line y1="-9" y2="-18" transform="rotate(144)" />
                <line y1="-9" y2="-18" transform="rotate(216)" />
                <line y1="-9" y2="-18" transform="rotate(288)" />
              </g>
              <circle r="6.5" fill="#2d63f5" />
            </g>
            <circle r="42" fill="none" stroke="#1b2434" strokeWidth="3" />
            <path
              d="M-31-28A42 42 0 0 1 8-41"
              fill="none"
              stroke="#33435c"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
