import { Icon } from './Icon';
import './marquee.css';

const items = [
  'Koli & palet taşımacılığı',
  'Sanayi & kaba eşya',
  'Mühürlü taşımacılık',
  '81 il sevkiyat',
  'Düzenli ticari yük',
  'Atölye & fabrika çıkışı',
  'Depo & tedarikçi sevkiyatı',
  'Araç & teslim planı',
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
