import { Vazirmatn, Public_Sans } from 'next/font/google';

// Brand typefaces (Gate 2, Brief 001). Exposed as CSS variables on <html>.
export const fontAr = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ar',
  display: 'swap',
});

export const fontEn = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-en',
  display: 'swap',
});

export const fontVariables = `${fontAr.variable} ${fontEn.variable}`;
