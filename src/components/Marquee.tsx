import { Icon } from './Icon';
import './marquee.css';

const items = [
  'Evden eve nakliyat',
  'Şehirler arası',
  '81 il',
  'Paketleme',
  'Montaj & demontaj',
  'Sigortalı taşıma',
  'Ofis taşıma',
  'Parça eşya',
];

export function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-band">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {items.map((item) => (
                <span className="marquee-item" key={`${copy}-${item}`}>
                  <Icon name="asterisk" size={13} strokeWidth={2} className="marquee-star" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
