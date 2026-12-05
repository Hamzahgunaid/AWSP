import type { ReactNode } from 'react';

// A figure or code that must read left to right in both languages, for example
// ">$51M", "20+", "42.4%" or "$4.0M" (Brief 003 RTL fix). The dir attribute and
// the .ltr-value CSS rule both isolate it, so the symbol stays on the correct
// side on Arabic pages whichever one a browser applies.

/** True when the text has no Arabic letters or digits, so it can be shown left to right. */
export function isLatinValue(text: string): boolean {
  // Arabic block U+0600 to U+06FF (letters and Arabic-Indic digits).
  return !/[\u0600-\u06FF]/.test(text);
}

export default function LtrValue({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={className ? `ltr-value ${className}` : 'ltr-value'}>
      {children}
    </bdi>
  );
}
