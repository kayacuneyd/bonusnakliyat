# Bonus Nakliyat

Koli, palet, sanayi & kaba eşya ve mühürlü ticari yük sevkiyatı için tek sayfalık, mobil öncelikli tanıtım sitesi.

**Teknoloji:** Vite + React + TypeScript + Tailwind CSS (vanilla JS/HTML sayfa yok). Fontlar self-host edilir; harici font ya da görsel isteği yoktur.

## Çalıştırma

```bash
npm install
npm run dev        # geliştirme sunucusu
npm run build      # tip kontrolü + üretim derlemesi (dist/)
npm run preview    # dist/ çıktısını önizleme
npm run typecheck  # yalnızca TypeScript kontrolü
```

## Yayınlama

`npm run build` sonrası `dist/` klasörünü herhangi bir statik sunucuya (veya alt klasöre) yükleyin. `vite.config.ts` içindeki `base: './'` sayesinde varlık yolları göreli çalışır.

## İletişim bilgilerini güncelleme (hızlı yol)

Telefon, WhatsApp, e-posta, Instagram, e-posta konusu ve hazır mesaj şablonu tek bir ayar dosyasından yönetilir:

```
public/site-config.js      (kaynak kodda)
dist/site-config.js        (build sonrası sunucuya çıkan kopya)
```

**Site yayındayken (build gerekmez):**
1. Sunucudaki `site-config.js` dosyasını bir metin düzenleyiciyle açın.
2. Değiştirmek istediğiniz değerleri düzenleyip kaydedin.
3. Sayfayı yenileyin. Eski değer görünürse `Ctrl+F5` ile önbelleği atlayın.

```js
window.BONUS_SITE_CONFIG = {
  phone: '+90 545 202 66 87',
  whatsappNumber: '+90 545 202 66 87', // telefondan farklıysa değiştirin
  email: 'bonusnakliyat@gmail.com',
  instagram: '@bonusnakliyat',
  mailSubject: 'Ticari yük sevkiyatı teklif talebi',
  messageTemplate: [
    'Merhaba, ticari yük sevkiyatı için bilgi almak istiyorum.',
    '',
    'Yük tipi (koli / palet / sanayi-kaba eşya):',
    'Çıkış noktası:',
    'Varış noktası:',
    'Mühürlü sevkiyat gerekli mi?:',
    'Planlanan tarih / sıklık:',
  ],
};
```

- Telefonu `+90 545 202 66 87`, `0545 202 66 87` veya `5452026687` biçiminde yazabilirsiniz; arama ve WhatsApp bağlantıları otomatik düzeltilir.
- Instagram için `@bonusnakliyat`, `bonusnakliyat` veya profil bağlantısı yazılabilir.
- Tırnak işaretlerini silmeyin, satır sonlarındaki virgülleri koruyun. Boş bırakılan ya da geçersiz değerlerde eski/varsayılan bilgi kullanılır.
- Değişiklikler header, hero, iletişim bölümü, footer ve sağ alttaki mesaj balonuna anında yansır.
- Yeni bir build alırsanız `public/site-config.js` içindeki güncel değerler `dist/site-config.js` üzerine kopyalanır. Yedek/varsayılan değerler `src/lib/site.ts` içindeki `defaults` nesnesindedir.

## Yapı

```
index.html                  Vite girişi, meta/OG etiketleri, site-config.js yüklemesi
public/site-config.js       Hızlı düzenlenebilir iletişim ayarları (build'siz güncelleme)
src/main.tsx                React kökü, font ve stil importları
src/App.tsx                 Sayfa iskeleti + scroll reveal
src/lib/site.ts             Ayar okuma, telefon/Instagram doğrulama ve link üreticileri
src/components/             Header, Hero, TruckScene (2D SVG), Marquee,
                            Services, Process, WhyBonus, Contact, Footer,
                            ChatWidget ve bileşen stilleri
src/assets/logo.svg         Bonus kafa amblemli nakliye kamyonu logosu
public/favicon.svg          Site ikonu
```

## Renk paleti

- Ana vurgu: `#f03030` (`--color-red`)
- Metin/buton kontrastı: `#c81e1e` (`--color-red-deep`), hover `#a31818`
- Koyu zemin vurguları: `#ffb3b3` (`--color-rose`), `#ffd9d9` (`--color-rose-soft`)

## Erişilebilirlik ve hareket

- `prefers-reduced-motion` tercihinde tüm animasyonlar ve scroll efektleri durur.
- Klavye ile gezinme, görünür odak halkaları, "İçeriğe geç" bağlantısı, Escape ile menü/chat kapatma ve `aria-*` etiketleri mevcuttur.
- Chat balonu mesajı WhatsApp veya e-posta uygulamasında hazır açar; gönderim kullanıcı onayıyla tamamlanır.
