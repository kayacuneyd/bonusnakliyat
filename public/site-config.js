/**
 * Bonus Nakliyat — iletişim ayarları
 * ------------------------------------------------------------------
 * Telefon, WhatsApp, e-posta ve hazır mesaj şablonunu buradan değiştirin.
 *
 * Site yayındayken en hızlı yöntem:
 *   1. Sunucudaki  site-config.js  dosyasını bir metin düzenleyiciyle açın.
 *   2. Aşağıdaki değerleri değiştirip kaydedin (yeni build gerekmez).
 *   3. Tarayıcıda sayfayı yenileyin (eski değer görünürse Ctrl+F5).
 *
 * Kaynak kodda çalışıyorsanız bu dosya  public/site-config.js  yolundadır;
 * `npm run build` bu dosyayı olduğu gibi dist/site-config.js içine kopyalar.
 *
 * Not: Tırnak işaretlerini silmeyin, satır sonlarına virgül koymayı unutmayın.
 * Telefonu "+90 555 111 22 33", "0555 111 22 33" veya "5551112233"
 * biçimlerinden herhangi biriyle yazabilirsiniz; WhatsApp ve arama
 * bağlantıları otomatik olarak doğru biçime çevrilir.
 */
window.BONUS_SITE_CONFIG = {
  // Telefon numarası (sitede görünen ve "ara" bağlantısında kullanılan numara)
  phone: '+90 545 809 34 52',

  // WhatsApp numarası telefondan farklıysa yazın; aynıysa boş bırakın.
  whatsappNumber: '+90 545 809 34 52',

  // E-posta adresi
  email: 'bonusnakliyat@gmail.com',

  // E-posta konusu
  mailSubject: 'Nakliyat teklifi talebi',

  // Boş mesajla tıklanınca WhatsApp / e-postaya hazır gelen şablon.
  // Her satır ayrı bir öğedir; boş satır bırakmak için '' kullanın.
  messageTemplate: [
    'Merhaba, taşınma için bilgi almak istiyorum.',
    '',
    'Nereden:',
    'Nereye:',
    'Taşınma tarihi:',
    'Eşya durumu:',
  ],
};
