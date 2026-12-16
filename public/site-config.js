/**
 * Bonus Nakliyat — iletişim ayarları
 * ------------------------------------------------------------------
 * Telefon, WhatsApp, e-posta, Instagram ve hazır mesaj şablonunu buradan değiştirin.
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
 * Telefonu "+90 545 202 66 87", "0545 202 66 87" veya "5452026687"
 * biçimlerinden herhangi biriyle yazabilirsiniz; WhatsApp ve arama
 * bağlantıları otomatik olarak doğru biçime çevrilir.
 */
window.BONUS_SITE_CONFIG = {
  // Telefon numarası (sitede görünen ve "ara" bağlantısında kullanılan numara)
  phone: '+90 545 202 66 87',

  // WhatsApp numarası telefondan farklıysa yazın; aynıysa boş bırakın.
  whatsappNumber: '+90 545 202 66 87',

  // E-posta adresi
  email: 'bonusnakliyat@gmail.com',

  // Instagram kullanıcı adı (@ ile ya da yalnızca kullanıcı adı)
  instagram: '@bonusnakliyat',

  // E-posta konusu
  mailSubject: 'Ticari yük sevkiyatı teklif talebi',

  // Boş mesajla tıklanınca WhatsApp / e-postaya hazır gelen şablon.
  // Her satır ayrı bir öğedir; boş satır bırakmak için '' kullanın.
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
