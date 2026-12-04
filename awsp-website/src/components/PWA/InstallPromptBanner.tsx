'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'awsp-install-dismissed-at';
const DISMISS_DAYS = 10;

function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return window.matchMedia('(display-mode: standalone)').matches || nav.standalone === true;
}

function isIOS(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return /iphone|ipad|ipod/i.test(nav.userAgent) && !('MSStream' in window);
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    if (Number.isNaN(dismissedAt)) return false;
    const days = (Date.now() - dismissedAt) / (1000 * 60 * 60 * 24);
    return days < DISMISS_DAYS;
  } catch {
    return false;
  }
}

const noopSubscribe = () => () => {};

export default function InstallPromptBanner({ locale }: { locale: string }) {
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-arabic)' : 'var(--font-sans)';

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [userDismissed, setUserDismissed] = useState(false);
  // false during server render and hydration, true on the client afterwards
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const eligible = isClient && !userDismissed && !isStandalone() && !wasRecentlyDismissed();
  const showIos = eligible && isIOS();

  useEffect(() => {
    if (!eligible || showIos) return;

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setUserDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [eligible, showIos]);

  const dismiss = () => {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch {}
    setUserDismissed(true);
    setDeferredPrompt(null);
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    dismiss();
  };

  const visible = eligible && (showIos || !!deferredPrompt);
  if (!visible) return null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      style={{
        position: 'fixed', insetInlineStart: 0, insetInlineEnd: 0,
        bottom: 'env(safe-area-inset-bottom, 0px)',
        zIndex: 60, padding: 'var(--container-padding)',
        display: 'flex', justifyContent: 'center',
      }}
    >
      <div style={{
        width: '100%', maxWidth: '480px',
        background: 'var(--paper)', border: '1px solid var(--line-2)',
        borderRadius: 'var(--radius-lg)', boxShadow: '0 12px 32px -12px rgba(14,42,71,0.35)',
        padding: '16px', display: 'flex', alignItems: 'center', gap: '14px',
      }}>
        <img
          src="/images/awsp-logo-emblem.png"
          alt="AWSP"
          width={40}
          height={40}
          style={{ width: '40px', height: '40px', flexShrink: 0 }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: ff, fontSize: '13px', fontWeight: 600,
            color: 'var(--ink-800)', marginBottom: '2px',
          }}>
            {isAr ? 'ثبّت تطبيق AWSP' : 'Install the AWSP app'}
          </div>
          <div style={{ fontFamily: ff, fontSize: '12px', color: 'var(--gray-500)', lineHeight: 1.4 }}>
            {showIos
              ? (isAr
                  ? 'اضغط على زر المشاركة، ثم اختر "إضافة إلى الشاشة الرئيسية".'
                  : 'Tap Share, then "Add to Home Screen".')
              : (isAr
                  ? 'أضف الموقع إلى شاشتك الرئيسية للوصول السريع.'
                  : 'Add this site to your home screen for quick access.')}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          {!showIos && (
            <button
              onClick={handleInstall}
              style={{
                padding: '8px 16px', fontFamily: ff, fontSize: '13px', fontWeight: 600,
                background: 'var(--ink-800)', color: '#fff', border: 'none',
                borderRadius: 'var(--radius)', cursor: 'pointer',
              }}
            >
              {isAr ? 'تثبيت' : 'Install'}
            </button>
          )}
          <button
            onClick={dismiss}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            style={{
              width: '28px', height: '28px', display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center',
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--gray-400)', fontSize: '18px', lineHeight: 1, flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
