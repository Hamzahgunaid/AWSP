export default function OfflinePage() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      background: 'var(--paper)', color: 'var(--ink-800)',
      padding: '32px', gap: '20px',
    }}>
      <img
        src="/images/awsp-logo-emblem.png"
        alt="AWSP"
        width={64}
        height={64}
        style={{ width: '64px', height: '64px' }}
      />
      <div>
        <h1 style={{
          fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.4rem, 4vw, 1.8rem)',
          color: 'var(--ink-800)', margin: '0 0 8px',
        }}>
          You&rsquo;re offline
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '15px',
          color: 'var(--gray-500)', margin: 0,
        }}>
          Please check your connection and try again.
        </p>
      </div>
      <div dir="rtl" style={{ borderTop: '1px solid var(--line)', paddingTop: '20px', marginTop: '4px' }}>
        <h2 style={{
          fontFamily: 'var(--font-arabic)', fontSize: 'clamp(1.2rem, 3.5vw, 1.5rem)',
          fontWeight: 600, color: 'var(--ink-800)', margin: '0 0 8px',
        }}>
          أنت غير متصل بالإنترنت
        </h2>
        <p style={{
          fontFamily: 'var(--font-arabic)', fontSize: '14px',
          color: 'var(--gray-500)', margin: 0,
        }}>
          يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.
        </p>
      </div>
    </div>
  );
}
