# Bonus Nakliyat

Evden eve ve şehirler arası (81 il) nakliyat için tek sayfalık, mobil öncelikli tanıtım sitesi.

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

Telefon, WhatsApp, e-posta, e-posta konusu ve hazır mesaj şablonu tek bir ayar dosyasından yönetilir:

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
  phone: '+90 555 111 22 33',
  whatsappNumber: '', // telefondan farklıysa yazın, aynıysa boş kalsın
  email: 'yeni@ornek.com',
  mailSubject: 'Nakliyat teklifi talebi',
  messageTemplate: [
    'Merhaba, taşınma için bilgi almak istiyorum.',
    '',
    'Nereden:',
    'Nereye:',
    'Taşınma tarihi:',
    'Eşya durumu:',
  ],
};
```

- Telefonu `+90 555 111 22 33`, `0555 111 22 33` veya `5551112233` biçiminde yazabilirsiniz; arama ve WhatsApp bağlantıları otomatik düzeltilir.
- Tırnak işaretlerini silmeyin, satır sonlarındaki virgülleri koruyun. Boş bırakılan ya da geçersiz değerlerde eski/varsayılan bilgi kullanılır.
- Değişiklikler header, hero, iletişim bölümü, footer ve sağ alttaki mesaj balonuna anında yansır.
- Yeni bir build alırsanız `public/site-config.js` içindeki güncel değerler `dist/site-config.js` üzerine kopyalanır. Yedek/varsayılan değerler `src/lib/site.ts` içindeki `defaults` nesnesindedir.

> Şu anki bilgiler (`+90 500 123 45 67`, `info@bonusnakliyat.com`) **örnek/placeholder** değerlerdir. Yayına almadan önce gerçek numara ve e-posta adresinizle değiştirin.

## Yapı

```
index.html                  Vite girişi, meta/OG etiketleri, site-config.js yüklemesi
public/site-config.js       Hızlı düzenlenebilir iletişim ayarları (build'siz güncelleme)
src/main.tsx                React kökü, font ve stil importları
src/App.tsx                 Sayfa iskeleti + scroll reveal
src/lib/site.ts             Ayar okuma, telefon/e-posta doğrulama ve link üreticileri
src/components/             Header, Hero, TruckScene (2D SVG), Marquee,
                            Services, Process, WhyBonus, Contact, Footer,
                            ChatWidget ve bileşen stilleri
src/assets/logo.svg         Maskelenerek kullanılan logo
public/favicon.svg          Site ikonu
```

## Erişilebilirlik ve hareket

- `prefers-reduced-motion` tercihinde tüm animasyonlar ve scroll efektleri durur.
- Klavye ile gezinme, görünür odak halkaları, "İçeriğe geç" bağlantısı, Escape ile menü/chat kapatma ve `aria-*` etiketleri mevcuttur.
- Chat balonu mesajı WhatsApp veya e-posta uygulamasında hazır açar; gönderim kullanıcı onayıyla tamamlanır.
