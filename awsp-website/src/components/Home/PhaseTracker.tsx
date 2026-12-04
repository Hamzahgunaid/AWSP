'use client';

import { useState } from 'react';
import Link from 'next/link';
import phases from '@/data/phases.json';

const STATUS_CONFIG = {
  completed: { chipClass: 'chip-completed', dotColor: 'var(--amber-500)', en: 'Completed',   ar: 'مكتملة'  },
  active:    { chipClass: 'chip-active',    dotColor: 'var(--blue-600)', en: 'In Progress', ar: 'جارية'   },
  planned:   { chipClass: 'chip-planned',   dotColor: 'var(--line)', en: 'Planned',     ar: 'مخططة'  },
};

export default function PhaseTracker({ locale }: { locale: string }) {
  const [open, setOpen] = useState<number | null>(1);
  const isAr = locale === 'ar';
  const ff = isAr ? 'var(--font-ar)' : 'var(--font-en)';

  const visible = phases.slice(0, 3);

  return (
    <section style={{ background: 'var(--page)', padding: '120px 0', position: 'relative' }}>
      <div className="wrap">

        {/* Intro: two-column — headline left, summary card right */}
        <div className="stack-mobile" style={{
          display: 'grid', gridTemplateColumns: '1fr 1.2fr', minWidth: 0,
          gap: '64px', alignItems: 'end', marginBottom: '80px',
        }}>
          <div>
            <span className="eyebrow" style={{ fontFamily: ff }}>
              {isAr ? 'رحلة التخطيط' : 'The Planning Journey'}
            </span>
            <h2 style={{
              fontFamily: isAr ? 'var(--font-ar)' : 'var(--font-en)',
              fontSize: 'clamp(2rem, 3.4vw, 3.2rem)', lineHeight: 1.05, marginTop: '16px',
            }}>
              {isAr
                ? 'اثنتا عشرة مرحلة متسلسلة من الإطار إلى الإقرار العام.'
                : <>Twelve sequenced phases<br/>from framework to public endorsement.</>}
            </h2>
            <p className="lead" style={{ marginTop: '24px', fontFamily: ff }}>
              {isAr
                ? 'يتضمن AWSP اثنتي عشرة مرحلة متسلسلة منطقياً، من يوليو ٢٠٢٥ إلى يناير ٢٠٢٩. تُبنى كل مرحلة على مخرجات المرحلة السابقة المُتحقق منها.'
                : 'The AWSP is structured around twelve logically sequenced phases, spanning July 2025 to January 2029. Each phase builds on validated outputs of the preceding stages, with intentional overlaps that enable stakeholder engagement and timely course correction.'}
            </p>
          </div>

          <div>
            <div style={{
              background: 'var(--surface)', border: '1px solid var(--line)',
              borderRadius: 'var(--radius-lg)', padding: '24px 28px', marginTop: '28px',
            }}>
              {[
                { k: isAr ? 'نافذة البرنامج'  : 'Programme window', v: 'Jul 2025 → Jan 2029' },
                { k: isAr ? 'إجمالي المراحل'   : 'Total phases',     v: '12' },
                { k: isAr ? 'مكتملة'           : 'Completed',        v: isAr ? '١ من ١٢' : '1 of 12' },
                { k: isAr ? 'قيد التنفيذ'      : 'In progress',      v: isAr ? 'المراحل ٢–٣' : 'Phases 2 — 3' },
                { k: isAr ? 'المعلم القادم'     : 'Next milestone',   v: isAr ? 'الموافقة على تصميم المسح · يناير ٢٠٢٦' : 'Survey design sign-off · Jan 2026' },
              ].map(row => (
                <div key={row.k} style={{
                  display: 'flex', justifyContent: 'space-between',
                  padding: '12px 0', fontSize: '14px',
                  borderBottom: '1px solid var(--line)',
                }}>
                  <span style={{ color: 'var(--text-muted)', fontFamily: ff }}>{row.k}</span>
                  <span style={{ color: 'var(--text)', fontWeight: '600', fontFamily: 'var(--font-en)' }}>{row.v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '14px', marginTop: '16px', flexWrap: 'wrap' }}>
              {(['completed', 'active', 'planned'] as const).map(s => {
                const cfg = STATUS_CONFIG[s];
                return (
                  <span key={s} className={`chip ${cfg.chipClass}`}>
                    <span className="chip-dot" />
                    {isAr ? cfg.ar : cfg.en}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vertical timeline */}
        <div style={{
          position: 'relative',
          paddingInlineStart: '56px',
          maxWidth: '920px', margin: '0 auto',
        }}>
          <div style={{
            position: 'absolute',
            insetInlineStart: '22px',
            top: 0, bottom: 0, width: '2px',
            background: 'linear-gradient(180deg, var(--amber-500) 0%, var(--blue-600) 18%, var(--line) 55%, var(--line) 100%)',
          }} />

          {visible.map((phase, i) => {
            const st = phase.status as 'completed' | 'active' | 'planned';
            const cfg = STATUS_CONFIG[st];
            const isOpen = open === i;

            return (
              <div key={phase.id} style={{ position: 'relative', marginBottom: '56px' }}>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  insetInlineStart: '-42px', top: '8px',
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: cfg.dotColor,
                  border: '3px solid var(--page)',
                  boxShadow: st === 'active'
                    ? '0 0 0 1px var(--blue-600), 0 0 0 6px color-mix(in srgb, var(--blue-600) 18%, transparent)'
                    : `0 0 0 1px ${cfg.dotColor}`,
                  zIndex: 1,
                  animation: st === 'active' ? 'pulseActive 2s ease-in-out infinite' : 'none',
                }} />

                {/* Phase number */}
                <div style={{
                  position: 'absolute',
                  insetInlineStart: '-78px', top: 0,
                  fontFamily: 'var(--font-en)',
                  fontSize: '12px', fontWeight: '500', letterSpacing: '0.08em',
                  color: 'var(--text-muted)', width: '28px',
                  textAlign: isAr ? 'left' : 'right',
                }}>
                  P.{String(phase.id).padStart(2, '0')}
                </div>

                {/* Phase card */}
                <div style={{
                  background: 'var(--surface)',
                  border: `1px solid ${isOpen ? 'var(--blue-600)' : 'var(--line)'}`,
                  borderRadius: 'var(--radius-lg)', overflow: 'hidden',
                  transition: 'all 220ms ease',
                  boxShadow: isOpen ? '0 18px 40px -22px color-mix(in srgb, var(--text) 18%, transparent)' : 'none',
                }}>
                  {/* Card header — clickable */}
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{
                      width: '100%', display: 'flex', flexWrap: 'wrap',
                      justifyContent: 'space-between', alignItems: 'flex-start',
                      padding: '24px 28px', gap: '16px',
                      background: 'transparent', border: 'none',
                      cursor: 'pointer', textAlign: 'start',
                      transition: 'background 160ms ease',
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--blue-50)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: 'var(--font-en)', fontSize: '13px',
                        color: 'var(--blue-700)', letterSpacing: '0.1em',
                        textTransform: 'uppercase', marginBottom: '4px',
                      }}>
                        {isAr ? `المرحلة ${phase.id}` : `Phase ${phase.id}`}
                        {st === 'active' ? (isAr ? ' · المرحلة الحالية' : ' · Current Phase') : ''}
                      </div>
                      <h3 style={{
                        fontFamily: isAr ? 'var(--font-ar)' : 'var(--font-en)',
                        fontSize: '1.35rem', margin: '0 0 8px', letterSpacing: '-0.01em',
                        color: 'var(--text)',
                      }}>
                        {isAr ? phase.name_ar : phase.name_en}
                      </h3>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: ff, fontVariantNumeric: 'tabular-nums' }}>
                        {phase.start_date} → {phase.end_date}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', flexShrink: 0 }}>
                      <span className={`chip ${cfg.chipClass}`}>
                        <span className="chip-dot" />
                        {isAr ? cfg.ar : cfg.en}
                      </span>
                      <span style={{
                        width: '36px', height: '36px', borderRadius: '50%',
                        border: '1px solid var(--line)',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 200ms ease',
                        background: isOpen ? 'var(--blue-700)' : 'transparent',
                        color: isOpen ? 'var(--surface)' : 'var(--blue-700)',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                        flexShrink: 0, fontSize: '20px', lineHeight: '1',
                      }}>+</span>
                    </div>
                  </button>

                  {/* Expandable body */}
                  {isOpen && (
                    <div className="stack-mobile" style={{
                      padding: '24px 28px 28px',
                      borderTop: '1px solid var(--line)',
                      display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '36px', minWidth: 0,
                    }}>
                      <div>
                        <p style={{ color: 'var(--text)', lineHeight: 1.6, fontFamily: ff, fontSize: '15px', marginBottom: '20px' }}>
                          {isAr ? phase.description_ar : phase.description_en}
                        </p>
                        <div style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--blue-700)', marginBottom: '12px', fontFamily: ff }}>
                          {isAr ? 'الأنشطة الرئيسية' : 'Key activities'}
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                          {(isAr ? phase.activities_ar : phase.activities_en).map((a, j) => (
                            <li key={j} style={{ position: 'relative', paddingInlineStart: '18px', fontSize: '14px', lineHeight: 1.5, marginBottom: '8px', color: 'var(--text)', fontFamily: ff }}>
                              <span style={{ position: 'absolute', insetInlineStart: 0, top: '9px', width: '6px', height: '6px', background: 'var(--blue-600)', borderRadius: '50%', display: 'inline-block' }} />
                              {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--blue-700)', marginBottom: '12px', fontFamily: ff }}>
                          {isAr ? 'مخرجات المرحلة' : 'Phase outputs'}
                        </div>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                          {(isAr ? phase.outputs_ar : phase.outputs_en).map((o, j) => (
                            <li key={j} style={{ position: 'relative', paddingInlineStart: '18px', fontSize: '14px', lineHeight: 1.5, marginBottom: '8px', color: 'var(--text)', fontFamily: ff }}>
                              <span style={{ position: 'absolute', insetInlineStart: 0, top: '9px', width: '6px', height: '6px', background: 'var(--amber-500)', borderRadius: '50%', display: 'inline-block' }} />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* View full roadmap */}
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <Link href={`/${locale}/about#phases`} className="btn btn-secondary" style={{ fontFamily: ff }}>
            {isAr ? 'عرض خارطة الطريق الكاملة' : 'View Full Roadmap'}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="icon-dir" style={{ width: 16, height: 16 }}>
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes pulseActive {
          0%,100% { box-shadow: 0 0 0 1px var(--blue-600), 0 0 0 6px color-mix(in srgb, var(--blue-600) 18%, transparent); }
          50%      { box-shadow: 0 0 0 1px var(--blue-600), 0 0 0 10px color-mix(in srgb, var(--blue-600) 8%, transparent); }
        }
      `}</style>
    </section>
  );
}
