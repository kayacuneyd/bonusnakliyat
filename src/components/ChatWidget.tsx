import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { LogoMark } from './LogoMark';
import { mailtoUrl, messageWithNote, OPEN_CHAT_EVENT, whatsappUrl } from '../lib/site';
import './chat.css';

const TEASER_KEY = 'bonus-chat-teaser';

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [note, setNote] = useState('');

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const focusTimer = useRef<number | null>(null);

  const rememberTeaser = () => {
    try {
      sessionStorage.setItem(TEASER_KEY, '1');
    } catch {
      // Gizli sekmede depolama kapalı olabilir; sorun değil.
    }
  };

  const focusChat = useCallback(() => {
    if (focusTimer.current) window.clearTimeout(focusTimer.current);
    focusTimer.current = window.setTimeout(() => {
      const isDesktop = window.matchMedia('(min-width: 640px)').matches;
      if (isDesktop) {
        textareaRef.current?.focus({ preventScroll: true });
      } else {
        panelRef.current?.focus({ preventScroll: true });
      }
    }, 300);
  }, []);

  const openChat = useCallback(() => {
    setOpen(true);
    setTeaser(false);
    rememberTeaser();
    focusChat();
  }, [focusChat]);

  const closeChat = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
    }
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    rememberTeaser();
  };

  // Sayfanın başka yerlerindeki "Teklif al" düğmeleri bu olayı dinler.
  useEffect(() => {
    const onRequest = () => openChat();
    window.addEventListener(OPEN_CHAT_EVENT, onRequest);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onRequest);
  }, [openChat]);

  // İlk ziyarette kısa bir karşılama balonu göster, kendiliğinden geri çek.
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(TEASER_KEY) === '1';
    } catch {
      alreadySeen = false;
    }
    if (alreadySeen) return;

    const showTimer = window.setTimeout(() => setTeaser(true), 2800);
    const hideTimer = window.setTimeout(() => setTeaser(false), 13000);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  // Dışarı tıklama ve Escape ile kapatma.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (root && event.target instanceof Node && !root.contains(event.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeChat(true);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeChat]);

  // Mobil klavye açıldığında balonu görünür alanda tut.
  useEffect(() => {
    if (!open) return;
    const viewport = window.visualViewport;
    const root = rootRef.current;
    if (!viewport || !root) return;

    const updateOffset = () => {
      const offset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      root.style.setProperty('--vv-offset', `${Math.round(offset)}px`);
    };

    updateOffset();
    viewport.addEventListener('resize', updateOffset);
    viewport.addEventListener('scroll', updateOffset);

    return () => {
      viewport.removeEventListener('resize', updateOffset);
      viewport.removeEventListener('scroll', updateOffset);
      root.style.setProperty('--vv-offset', '0px');
    };
  }, [open]);

  useEffect(
    () => () => {
      if (focusTimer.current) window.clearTimeout(focusTimer.current);
    },
    [],
  );

  const message = messageWithNote(note);
  const waHref = whatsappUrl(message);
  const mailHref = mailtoUrl(message);

  const closeFromButton = () => {
    closeChat(true);
  };

  return (
    <div ref={rootRef} className={`chat-widget ${open ? 'is-open' : ''}`}>
      {/* Karşılama balonu */}
      <div
        className={`chat-teaser ${teaser && !open ? 'is-visible' : ''}`}
        aria-hidden={!(teaser && !open)}
      >
        <button
          type="button"
          className="chat-teaser-main"
          onClick={openChat}
          tabIndex={teaser && !open ? 0 : -1}
        >
          <span className="chat-teaser-kicker">Bonus Nakliyat</span>
          <span className="chat-teaser-text">Ticari yükünüz için hızlı teklif alın.</span>
        </button>
        <button
          type="button"
          className="chat-teaser-close"
          aria-label="Tanıtım mesajını kapat"
          onClick={dismissTeaser}
          tabIndex={teaser && !open ? 0 : -1}
        >
          <Icon name="close" size={12} strokeWidth={2} />
        </button>
      </div>

      {/* Mesaj balonu paneli */}
      <section
        ref={panelRef}
        id="chat-panel"
        className="chat-panel"
        role="dialog"
        aria-label="Bonus Nakliyat ile iletişim"
        aria-hidden={!open}
        inert={!open}
        tabIndex={-1}
      >
        <div className="chat-head">
          <span className="chat-avatar" aria-hidden="true">
            <LogoMark className="chat-avatar-mark" />
          </span>
          <div className="chat-head-text">
            <p className="chat-title">Bonus Nakliyat</p>
            <p className="chat-status">
              <span className="chat-status-dot" aria-hidden="true" />
              Hızlı teklif için buradayız
            </p>
          </div>
          <button type="button" className="chat-close" aria-label="Mesaj balonunu kapat" onClick={closeFromButton}>
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="chat-body">
          <p className="chat-msg">Merhaba! Yük tipiniz ve çıkış-varış noktanız nedir?</p>
          <p className="chat-msg">Koli, palet, sanayi-kaba eşya ya da mühürlü sevkiyat; kısaca yazın, WhatsApp veya e-posta ile bize iletin.</p>

          <div className="chat-compose">
            <label htmlFor="chat-note" className="chat-label">
              Yük bilgisi <span>(isteğe bağlı)</span>
            </label>
            <textarea
              ref={textareaRef}
              id="chat-note"
              className="chat-input"
              rows={3}
              maxLength={500}
              placeholder="Örn: 6 palet, Tuzla'dan OSTİM'e, mühürlü, salı günü..."
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          <div className="chat-send">
            <a
              className="chat-send-btn chat-send-btn--wa"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={19} />
              <span>WhatsApp ile gönder</span>
              <Icon name="arrow-up-right" size={17} className="chat-send-arrow" />
            </a>
            <a className="chat-send-btn chat-send-btn--mail" href={mailHref}>
              <Icon name="mail" size={18} />
              <span>E-posta ile gönder</span>
              <Icon name="arrow-up-right" size={17} className="chat-send-arrow" />
            </a>
          </div>

          <p className="chat-hint">
            Mesajınız WhatsApp veya e-posta uygulamanızda hazır olarak açılır; göndermeye siz
            basınca bize ulaşır.
          </p>
        </div>
      </section>

      {/* Sabit mesaj balonu düğmesi */}
      <button
        ref={triggerRef}
        type="button"
        className="chat-trigger"
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Mesaj balonunu kapat' : 'Bonus Nakliyat ile iletişime geç'}
        onClick={() => (open ? closeChat(false) : openChat())}
      >
        <span className="chat-trigger-ring" aria-hidden="true" />
        <span className="chat-trigger-icon" aria-hidden="true">
          <Icon name={open ? 'close' : 'chat'} size={open ? 24 : 26} strokeWidth={1.8} />
        </span>
        {!open && <span className="chat-trigger-dot" aria-hidden="true" />}
      </button>
    </div>
  );
}
