# AI Session Ledger

## Current state
- Updated: 2026-12-16T21:32:29Z
- Active objective: Kurumsal/ticari yük odaklı içerik ve kırmızı marka paleti (tamamlandı)
- Last agent/profile: opencode

## Completed work
- Site içeriği bireysel ev taşımacılığından B2B ticari yük sevkiyatına dönüştürüldü: koli & palet, sanayi & kaba eşya, mühürlü taşımacılık, düzenli sevkiyat/rota planı, yükleme & elleçleme.
- `Hero`, `Services`, `Process`, `WhyBonus`, `Contact`, `Footer`, `ChatWidget`, `Marquee`, `TruckScene`, `index.html`, `README.md` ve `package.json` metinleri güncellendi.
- Kapsam netliği eklendi: sabit ekip/sigorta/montaj vaadi yerine araçla sevkiyat, yük güvenliği ve ek işçilik/elleçlemenin teklif aşamasında netleştirilmesi anlatıldı.
- Mavi marka paleti kırmızıya çevrildi: `--color-red #f03030`, `--color-red-deep #c81e1e`, `--color-red-darker #a31818`, `--color-rose #ffb3b3`, `--color-rose-soft #ffd9d9`; buton/etkileşim kontrastları deep red'e taşındı; SVG kamyon sahnesi ve CSS vurguları kırmızı paletle uyumlandı.
- Kullanıcının verdiği yeni logo SVG'si `src/assets/logo.svg` dosyasına işlendi; `LogoMark` `<img>` tabanlı yeni yapıya geçti; `public/favicon.svg` yeni logoyla güncellendi.
- İletişim bilgileri `src/lib/site.ts` ve `public/site-config.js` içinde güncellendi: telefon `+90 545 202 66 87`, e-posta `bonusnakliyat@gmail.com`, Instagram `@bonusnakliyat`; header/footer/contact/chat bağlantıları ve B2B mesaj şablonu eklendi.
- Hızlı teklif akışı yük tipi, çıkış-varış, mühürlü sevkiyat ihtiyacı ve tarih/sıklık bilgisine göre güncellendi.

## Validation
- `npm install` (bağımlılıklar kuruldu; `package-lock.json` değişikliği geri alındı, bağımlılık sürümlerinde değişiklik yok).
- `npm run build` (`tsc -b && vite build`) başarılı; 43 modül derlendi.
- `rg` ile eski evden eve/blue/team/insurance/montaj ifadeleri ve eski renk değişkenleri tarandı; kullanıcıya görünen metinlerde kalıntı bulunmadı.
- Üretim CSS çıktısında `.text-red` ve `.text-rose` utility'lerinin üretildiği doğrulandı.
- `vite preview` ile sunucu ayağa kaldırılıp `dist/index.html` ve `site-config.js` 200 yanıtıyla kontrol edildi; tarayıcı bağlantısı çevrimdışı olduğu için görsel ekran görüntüsü alınamadı.
- Bilinen uyarı: Vite, `index.html` içindeki klasik `<script src="./site-config.js">` etiketi için bundle edilemediği uyarısını veriyor (hata değil; dosya dist'e kopyalanıyor ve çalışma zamanı ayarları için bilinçli).

## Open items / next action
- Yayın öncesi tarayıcıda masaüstü/mobil görsel kontrol ve kırmızı zeminlerde metin kontrastı (özellikle contact/lead ve ghost butonlar) gözle doğrulanmalı; mümkünse `npm run preview` ile screenshot alınmalı.
- `dist/` çıktısı yayınlanacaksa sunucudaki `site-config.js` değerlerinin güncel iletişim bilgileriyle aynı olduğu kontrol edilmeli.
- Gelecekte yeni özellik eklenirse `public/site-config.js` ve `src/lib/site.ts` defaults değerleri birlikte güncellenmeli.

## Access notes
- Do not store secrets here. Describe tools, hosts, and profiles only.
- Hostinger/Contabo erişimi protokoldeki adlandırılmış MCP/SSH yolları üzerinden yapılmalı; token/parola bu dosyaya yazılmamalı.
